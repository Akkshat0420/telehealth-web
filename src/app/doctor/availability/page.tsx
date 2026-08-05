// src/app/(doctor)/availability/page.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import {
  Clock,
  Plus,
  Trash2,
  Save,
  Loader2,
  Sun,
  Moon,
  Calendar,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TimeSlot {
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

interface DayAvailability {
  day: string;
  enabled: boolean;
  slots: TimeSlot[];
}

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export default function DoctorAvailabilityPage() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [availability, setAvailability] = useState<DayAvailability[]>(
    DAYS.map(day => ({
      day,
      enabled: day !== 'Sunday',
      slots: day !== 'Sunday' ? [
        { startTime: '09:00', endTime: '12:00', isBooked: false },
        { startTime: '14:00', endTime: '18:00', isBooked: false },
      ] : [],
    }))
  );

  const addTimeSlot = (dayIndex: number) => {
    const newAvailability = [...availability];
    newAvailability[dayIndex].slots.push({
      startTime: '09:00',
      endTime: '17:00',
      isBooked: false,
    });
    setAvailability(newAvailability);
  };

  const removeTimeSlot = (dayIndex: number, slotIndex: number) => {
    const newAvailability = [...availability];
    newAvailability[dayIndex].slots.splice(slotIndex, 1);
    setAvailability(newAvailability);
  };

  const updateTimeSlot = (
    dayIndex: number,
    slotIndex: number,
    field: 'startTime' | 'endTime',
    value: string
  ) => {
    const newAvailability = [...availability];
    newAvailability[dayIndex].slots[slotIndex][field] = value;
    setAvailability(newAvailability);
  };

  const toggleDay = (dayIndex: number) => {
    const newAvailability = [...availability];
    newAvailability[dayIndex].enabled = !newAvailability[dayIndex].enabled;
    if (newAvailability[dayIndex].enabled && newAvailability[dayIndex].slots.length === 0) {
      newAvailability[dayIndex].slots = [
        { startTime: '09:00', endTime: '17:00', isBooked: false },
      ];
    }
    setAvailability(newAvailability);
  };

  const saveAvailability = async () => {
    try {
      setIsSaving(true);
      // Save to Firestore
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: 'Success',
        description: 'Availability updated successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save availability',
        variant: 'destructive',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Availability</h1>
          <p className="text-gray-500 mt-1">
            Set your working hours and availability
          </p>
        </div>
        <Button onClick={saveAvailability} disabled={isSaving}>
          {isSaving ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save Changes
        </Button>
      </div>

      {/* Weekly Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Schedule</CardTitle>
          <CardDescription>
            Configure your availability for each day of the week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {availability.map((day, dayIndex) => (
              <div
                key={day.day}
                className={`p-4 rounded-lg border ${
                  day.enabled ? 'bg-white' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Switch
                      checked={day.enabled}
                      onCheckedChange={() => toggleDay(dayIndex)}
                    />
                    <h3 className="text-lg font-semibold">{day.day}</h3>
                  </div>
                  {day.enabled && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addTimeSlot(dayIndex)}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Slot
                    </Button>
                  )}
                </div>

                {day.enabled && (
                  <div className="space-y-3">
                    {day.slots.length === 0 ? (
                      <p className="text-gray-500 text-sm">
                        No time slots added. Click "Add Slot" to add working hours.
                      </p>
                    ) : (
                      day.slots.map((slot, slotIndex) => (
                        <div
                          key={slotIndex}
                          className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                        >
                          <Clock className="h-4 w-4 text-gray-500" />
                          
                          <div className="flex-1 grid grid-cols-2 gap-3">
                            <div>
                              <Label className="text-xs text-gray-500">Start Time</Label>
                              <Input
                                type="time"
                                value={slot.startTime}
                                onChange={(e) =>
                                  updateTimeSlot(dayIndex, slotIndex, 'startTime', e.target.value)
                                }
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label className="text-xs text-gray-500">End Time</Label>
                              <Input
                                type="time"
                                value={slot.endTime}
                                onChange={(e) =>
                                  updateTimeSlot(dayIndex, slotIndex, 'endTime', e.target.value)
                                }
                                className="mt-1"
                              />
                            </div>
                          </div>

                          {slot.isBooked ? (
                            <Badge>Booked</Badge>
                          ) : (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              Available
                            </Badge>
                          )}

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeTimeSlot(dayIndex, slotIndex)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Consultation Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Consultation Settings</CardTitle>
          <CardDescription>
            Configure consultation duration and buffer time
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Consultation Duration (minutes)</Label>
              <Select defaultValue="30">
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Buffer Time (minutes)</Label>
              <Select defaultValue="5">
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select buffer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">No buffer</SelectItem>
                  <SelectItem value="5">5 minutes</SelectItem>
                  <SelectItem value="10">10 minutes</SelectItem>
                  <SelectItem value="15">15 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}