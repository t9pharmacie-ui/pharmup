"use client";

import { useState } from "react";
import { format, isSameDay, parseISO } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlannerEvent } from "@/lib/mock-data";
import { Clock, Calendar as CalendarIcon, ArrowRight } from "lucide-react";
import { Link } from "lucide-react"; // Import issue fix? No, Link is standard lucide but let's use a button for nav
import { Button } from "@/components/ui/button";

interface CalendarViewProps {
    events: PlannerEvent[];
    onEventClick: (event: PlannerEvent) => void;
}

export function CalendarView({ events, onEventClick }: CalendarViewProps) {
    const [date, setDate] = useState<Date | undefined>(new Date());

    // Filter events for selected date
    const selectedDateEvents = events.filter(event =>
        date && isSameDay(parseISO(event.startAt), date)
    );

    // Get dates with events for modifiers
    const eventDates = events.map(e => parseISO(e.startAt));

    return (
        <div className="flex flex-col md:flex-row gap-6 h-full">
            {/* Left: Calendar Grid */}
            <Card className="flex-1 md:max-w-[400px] h-fit">
                <CardHeader>
                    <CardTitle>Calendrier</CardTitle>
                </CardHeader>
                <CardContent className="p-0 flex justify-center pb-4">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        locale={fr}
                        className="rounded-md border shadow-none"
                        modifiers={{
                            hasEvent: eventDates
                        }}
                        modifiersStyles={{
                            hasEvent: {
                                fontWeight: 'bold',
                                textDecoration: 'underline',
                                color: '#2563eb' // Blue-600
                            }
                        }}
                    />
                </CardContent>
            </Card>

            {/* Right: Daily Agenda */}
            <div className="flex-1 flex flex-col h-full min-h-[400px]">
                <div className="mb-4">
                    <h2 className="text-xl font-semibold capitalize">
                        {date ? format(date, "EEEE d MMMM yyyy", { locale: fr }) : "Aucune date sélectionnée"}
                    </h2>
                    <p className="text-muted-foreground text-sm">
                        {selectedDateEvents.length} événement(s) prévu(s)
                    </p>
                </div>

                <ScrollArea className="flex-1 rounded-md border bg-slate-50/50 p-4">
                    {selectedDateEvents.length > 0 ? (
                        <div className="space-y-3">
                            {selectedDateEvents.map(event => (
                                <div
                                    key={event.id}
                                    onClick={() => onEventClick(event)}
                                    className="group flex flex-col sm:flex-row gap-4 p-4 bg-white rounded-lg border shadow-sm hover:shadow-md transition-all cursor-pointer border-l-4"
                                    style={{ borderLeftColor: event.color || '#cbd5e1' }}
                                >
                                    {/* Time Column */}
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground w-24 shrink-0">
                                        <Clock className="h-4 w-4" />
                                        {format(parseISO(event.startAt), "HH:mm")}
                                    </div>

                                    {/* Content Column */}
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                                                {event.title}
                                            </h3>
                                            <Badge variant="outline" className="capitalize text-[10px] h-5">
                                                {event.sourceType === 'prescription' ? 'Ordonnance' : 'Tâche'}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-muted-foreground mb-2">
                                            Source: {event.sourceType} • {event.id}
                                        </p>
                                    </div>

                                    {/* Action Column */}
                                    <div className="flex items-center justify-end sm:justify-start">
                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 group-hover:text-blue-600">
                                            <ArrowRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-2">
                            <CalendarIcon className="h-10 w-10 opacity-20" />
                            <p>Aucun événement ce jour.</p>
                        </div>
                    )}
                </ScrollArea>
            </div>
        </div>
    );
}
