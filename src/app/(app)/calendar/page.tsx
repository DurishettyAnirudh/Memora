"use client";

import { useCallback, useEffect, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import { useCalendarStore } from "@/stores/useCalendarStore";
import { useDomainStore } from "@/stores/useDomainStore";
import { useTaskStore } from "@/stores/useTaskStore";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";

export default function CalendarPage() {
  const calendarRef = useRef<FullCalendar>(null);
  const { currentView, setView, domainFilters, toggleDomainFilter, fetchEvents, events } =
    useCalendarStore();
  const { domains, fetchDomains } = useDomainStore();
  const { updateTask } = useTaskStore();

  useEffect(() => {
    fetchDomains();
  }, [fetchDomains]);

  const handleDatesSet = useCallback(
    (arg: { startStr: string; endStr: string }) => {
      fetchEvents(arg.startStr, arg.endStr);
    },
    [fetchEvents],
  );

  const handleEventDrop = useCallback(
    async (arg: { event: { id: string; startStr: string; endStr: string } }) => {
      await updateTask(Number(arg.event.id), {
        scheduled_start: arg.event.startStr,
        scheduled_end: arg.event.endStr,
      });
    },
    [updateTask],
  );

  const calendarEvents = events.map((e) => ({
    id: String(e.id),
    title: e.title,
    start: e.start,
    end: e.end,
    borderColor: e.domain_color || "var(--border-default)",
    backgroundColor: "var(--bg-surface)",
    textColor: "var(--text-primary)",
    extendedProps: {
      priority: e.priority,
      is_flexible: e.is_flexible,
      has_conflict: e.has_conflict,
    },
  }));

  const views = [
    { key: "timeGridDay" as const, label: "Day" },
    { key: "timeGridWeek" as const, label: "Week" },
    { key: "dayGridMonth" as const, label: "Month" },
    { key: "listWeek" as const, label: "Agenda" },
  ];

  return (
    <div className="flex flex-col gap-4 h-[calc(100vh-6rem)]">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {views.map((v) => (
            <Button
              key={v.key}
              variant={currentView === v.key ? "secondary" : "ghost"}
              size="compact"
              onClick={() => {
                setView(v.key);
                calendarRef.current?.getApi().changeView(v.key);
              }}
            >
              {v.label}
            </Button>
          ))}
        </div>
        <div className="flex gap-2">
          {domains.map((d) => (
            <button
              key={d.id}
              onClick={() => toggleDomainFilter(d.id)}
              className={domainFilters.includes(d.id) ? "opacity-40" : ""}
            >
              <Tag label={d.name} color={d.color} />
            </button>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="flex-1 min-h-0 rounded-[6px] border border-border-subtle bg-bg-surface p-2 [&_.fc]:font-sans [&_.fc-toolbar-title]:text-base [&_.fc-toolbar-title]:font-mono [&_.fc-button]:bg-bg-elevated [&_.fc-button]:border-border-subtle [&_.fc-button]:text-text-primary [&_.fc-button]:text-xs [&_.fc-button-active]:bg-accent [&_.fc-button-active]:text-bg-base [&_.fc-today-button]:bg-transparent [&_.fc-today-button]:text-text-secondary [&_.fc-day-today]:bg-bg-hover/30 [&_.fc-event]:rounded [&_.fc-event]:border-l-4 [&_.fc-event]:text-xs">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          initialView={currentView}
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "",
          }}
          editable
          droppable
          events={calendarEvents}
          datesSet={handleDatesSet}
          eventDrop={handleEventDrop}
          slotMinTime="06:00:00"
          slotMaxTime="24:00:00"
          allDaySlot={false}
          nowIndicator
          height="100%"
        />
      </div>
    </div>
  );
}
