import React, { useState, useEffect, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import resourceTimelinePlugin from '@fullcalendar/resource-timeline';
import interactionPlugin from '@fullcalendar/interaction';
import deLocale from '@fullcalendar/core/locales/de';

interface Car {
  id: string;
  title: string;
  brand: string;
  model: string;
  licensePlate: string;
}

interface Booking {
  id: string;
  resourceId: string;
  start: string;
  end: string;
  title: string;
  color: string;
  allDay?: boolean;
}

const BelegungsplanTest: React.FC = () => {
  const calendarRef = useRef<FullCalendar>(null);
  const [cars, setCars] = useState<Car[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentZoomIndex, setCurrentZoomIndex] = useState(8);
  const scrollPositionRef = useRef<number>(0);

  // Zoom levels
  const zoomLevels = [
    { duration: { days: 1 }, label: 'Level 1', slotLabelInterval: { days: 1 }, slotMinWidth: 200 },
    { duration: { days: 1 }, label: 'Level 2', slotLabelInterval: { days: 1 }, slotMinWidth: 180 },
    { duration: { days: 1 }, label: 'Level 3', slotLabelInterval: { days: 1 }, slotMinWidth: 160 },
    { duration: { days: 1 }, label: 'Level 4', slotLabelInterval: { days: 1 }, slotMinWidth: 140 },
    { duration: { days: 1 }, label: 'Level 5', slotLabelInterval: { days: 1 }, slotMinWidth: 120 },
    { duration: { days: 1 }, label: 'Level 6', slotLabelInterval: { days: 1 }, slotMinWidth: 100 },
    { duration: { days: 1 }, label: 'Level 7', slotLabelInterval: { days: 1 }, slotMinWidth: 80 },
    { duration: { days: 1 }, label: 'Level 8', slotLabelInterval: { days: 1 }, slotMinWidth: 60 },
    { duration: { days: 1 }, label: 'Level 9', slotLabelInterval: { days: 1 }, slotMinWidth: 40 },
    { duration: { days: 1 }, label: 'Level 10', slotLabelInterval: { days: 1 }, slotMinWidth: 30 },
    { duration: { days: 1 }, label: 'Level 11', slotLabelInterval: { days: 1 }, slotMinWidth: 25 },
    { duration: { days: 1 }, label: 'Level 12', slotLabelInterval: { days: 1 }, slotMinWidth: 20 },
    { duration: { days: 1 }, label: 'Level 13', slotLabelInterval: { days: 1 }, slotMinWidth: 15 },
    { duration: { days: 1 }, label: 'Level 14', slotLabelInterval: { days: 1 }, slotMinWidth: 12 },
    { duration: { days: 1 }, label: 'Level 15', slotLabelInterval: { days: 1 }, slotMinWidth: 10 },
  ];

  // Mock data
  const mockCars: Car[] = [
    { id: '1', title: 'BMW X3 (B-MW 123)', brand: 'BMW', model: 'X3', licensePlate: 'B-MW 123' },
    { id: '2', title: 'Audi A4 (B-AU 456)', brand: 'Audi', model: 'A4', licensePlate: 'B-AU 456' },
    { id: '3', title: 'Mercedes C-Klasse (B-ME 789)', brand: 'Mercedes', model: 'C-Klasse', licensePlate: 'B-ME 789' },
    { id: '4', title: 'VW Golf (B-VW 101)', brand: 'VW', model: 'Golf', licensePlate: 'B-VW 101' },
    { id: '5', title: 'Ford Focus (B-FO 202)', brand: 'Ford', model: 'Focus', licensePlate: 'B-FO 202' },
    { id: '6', title: 'Porsche 911 (B-PO 303)', brand: 'Porsche', model: '911', licensePlate: 'B-PO 303' },
    { id: '7', title: 'Tesla Model 3 (B-TE 404)', brand: 'Tesla', model: 'Model 3', licensePlate: 'B-TE 404' },
    { id: '8', title: 'BMW i3 (B-BM 505)', brand: 'BMW', model: 'i3', licensePlate: 'B-BM 505' },
  ];

  const mockBookings: Booking[] = [
    { id: 'booking-1', resourceId: '1', start: '2025-11-08T08:00:00', end: '2025-11-08T10:00:00', title: '#BU20250001', color: '#3B82F6', allDay: false },
    { id: 'booking-2', resourceId: '2', start: '2025-11-08T14:00:00', end: '2025-11-08T16:00:00', title: '#BU20250002', color: '#EF4444', allDay: false },
    { id: 'booking-3', resourceId: '3', start: '2025-11-08T09:00:00', end: '2025-11-08T12:00:00', title: '#BU20250003', color: '#10B981', allDay: false },
    { id: 'booking-4', resourceId: '4', start: '2025-11-09', end: '2025-11-11', title: '#BU20250004', color: '#F59E0B', allDay: true },
    { id: 'booking-5', resourceId: '5', start: '2025-11-09T10:00:00', end: '2025-11-09T18:00:00', title: '#BU20250005', color: '#8B5CF6', allDay: false },
    { id: 'booking-6', resourceId: '6', start: '2025-11-10T08:00:00', end: '2025-11-12T17:00:00', title: '#BU20250006', color: '#EC4899', allDay: false },
    { id: 'booking-7', resourceId: '7', start: '2025-11-10T12:00:00', end: '2025-11-10T14:00:00', title: '#BU20250007', color: '#06B6D4', allDay: false },
    { id: 'booking-8', resourceId: '8', start: '2025-11-11T06:00:00', end: '2025-11-11T20:00:00', title: '#BU20250008', color: '#84CC16', allDay: false },
  ];

  // Initialize data
  useEffect(() => {
    const initializeData = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));
      setCars(mockCars);
      setBookings(mockBookings);
      setLoading(false);
    };
    initializeData();
  }, []);

  // Mouse wheel zoom with proper position preservation
  useEffect(() => {
    const setupWheelZoom = () => {
      const api = calendarRef.current?.getApi();
      if (!api) {
        setTimeout(setupWheelZoom, 100);
        return;
      }
      const root = (api as any).el as HTMLElement;
      if (!root) {
        setTimeout(setupWheelZoom, 100);
        return;
      }

      let wheelLock = false;
      let lockTimer: number | undefined;

      const onWheel = (e: WheelEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        const isOverHeader = target.closest('.fc-timeline-header') !== null;
        if (!isOverHeader) return;

        if (target.closest('input,select,textarea,button,[role="button"],.fc-event')) return;

        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        if (wheelLock) return;
        wheelLock = true;

        // Get scroll container and save current scroll position
        const scrollContainer = root.querySelector('.fc-scroller') as HTMLElement;
        if (scrollContainer) {
          scrollPositionRef.current = scrollContainer.scrollLeft;
          console.log('💾 Saved scroll position:', scrollPositionRef.current);
        }

        setCurrentZoomIndex((prev) => {
          const dir = e.deltaY > 0 ? 1 : -1;
          const next = Math.max(0, Math.min(prev + dir, zoomLevels.length - 1));
          
          if (prev === next) {
            wheelLock = false;
            return prev;
          }

          return next;
        });

        window.clearTimeout(lockTimer);
        lockTimer = window.setTimeout(() => {
          wheelLock = false;
        }, 200) as unknown as number;
      };

      root.addEventListener('wheel', onWheel, { passive: false, capture: true });

      return () => {
        root.removeEventListener('wheel', onWheel, { capture: true });
      };
    };

    if (!loading) {
      setupWheelZoom();
    }
  }, [loading, zoomLevels.length]);

  // Restore scroll position after zoom change
  useEffect(() => {
    if (loading) return;

    const api = calendarRef.current?.getApi();
    if (!api) return;

    const root = (api as any).el as HTMLElement;
    if (!root) return;

    const restoreScroll = () => {
      const scrollContainer = root.querySelector('.fc-scroller') as HTMLElement;
      if (scrollContainer && scrollPositionRef.current !== undefined) {
        // Calculate the ratio to maintain relative position
        const oldWidth = scrollContainer.scrollWidth;
        
        setTimeout(() => {
          api.updateSize();
          
          setTimeout(() => {
            const newWidth = scrollContainer.scrollWidth;
            const ratio = newWidth / oldWidth;
            const newScrollPos = scrollPositionRef.current * ratio;
            
            scrollContainer.scrollLeft = newScrollPos;
            console.log('🔄 Restored scroll position:', newScrollPos);
          }, 50);
        }, 10);
      }
    };

    restoreScroll();
  }, [currentZoomIndex, loading]);

  // Right-click drag scroll
  useEffect(() => {
    if (loading) return;

    const setupDragScroll = () => {
      const api = calendarRef.current?.getApi();
      if (!api) {
        setTimeout(setupDragScroll, 100);
        return;
      }
      const calendarEl = (api as any).el as HTMLElement;
      if (!calendarEl) {
        setTimeout(setupDragScroll, 100);
        return;
      }

      const blockContextMenu = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        return false;
      };

      const directMouseDownHandler = (e: MouseEvent) => {
        if (e.button !== 2) return;

        const target = e.target as HTMLElement;
        if (!target || !calendarEl.contains(target)) return;

        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        const scrollContainer = calendarEl.querySelector('.fc-scroller') as HTMLElement;
        if (!scrollContainer) return;

        const startScrollLeft = scrollContainer.scrollLeft;
        const startScrollTop = scrollContainer.scrollTop;
        const startX = e.clientX;
        const startY = e.clientY;

        const handleMouseMove = (moveEvent: MouseEvent) => {
          moveEvent.preventDefault();
          moveEvent.stopPropagation();

          const deltaX = moveEvent.clientX - startX;
          const deltaY = moveEvent.clientY - startY;

          scrollContainer.scrollLeft = startScrollLeft - deltaX;
          scrollContainer.scrollTop = startScrollTop - deltaY;
        };

        const handleMouseUp = () => {
          document.removeEventListener('mousemove', handleMouseMove);
          document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove, { passive: false });
        document.addEventListener('mouseup', handleMouseUp, { passive: false });
      };

      calendarEl.addEventListener('mousedown', directMouseDownHandler as EventListener, { passive: false, capture: true });
      calendarEl.addEventListener('contextmenu', blockContextMenu, { passive: false });
      document.addEventListener('mousedown', directMouseDownHandler as EventListener, { passive: false, capture: true });
      document.addEventListener('contextmenu', blockContextMenu, { passive: false });

      return () => {
        calendarEl.removeEventListener('mousedown', directMouseDownHandler as EventListener, { capture: true });
        calendarEl.removeEventListener('contextmenu', blockContextMenu);
        document.removeEventListener('mousedown', directMouseDownHandler as EventListener, { capture: true });
        document.removeEventListener('contextmenu', blockContextMenu);
      };
    };

    setupDragScroll();
  }, [loading]);

  // Auto-scroll to today
  useEffect(() => {
    if (loading) return;

    const api = calendarRef.current?.getApi();
    if (!api) return;

    setTimeout(() => {
      const now = new Date();
      api.gotoDate(now);
      console.log('✅ Scrolled to today');
    }, 500);
  }, [loading]);

  if (loading) {
    return (
      <div className="flex-1 bg-white h-screen overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Belegungsplan wird geladen...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white h-screen overflow-hidden">
      <div className="h-full flex">
        <div className="flex-1 p-4">
          <h1 className="text-2xl font-bold mb-4">Belegungsplan Test (Mock-Daten)</h1>
          <div className="mb-2 text-sm text-gray-600">
            Zoom Level: {currentZoomIndex + 1} / {zoomLevels.length} | Scroll mit Mausrad über Header zum Zoomen
          </div>

          <FullCalendar
            ref={calendarRef}
            plugins={[resourceTimelinePlugin, interactionPlugin]}
            initialView="resourceTimelineDay"
            headerToolbar={false}
            buttonText={{ today: 'Heute', month: 'Monat', year: 'Jahr' }}
            locales={[deLocale]}
            locale="de"
            nowIndicator={true}
            views={{
              resourceTimelineDay: {
                type: 'resourceTimeline',
                duration: { years: 2 },
                slotLabelFormat: [
                  { month: 'long', year: 'numeric', omitCommas: true },
                  { week: 'short', omitCommas: true },
                  { weekday: 'short', day: '2-digit' },
                ],
                slotDuration: { hours: 1 },
              },
            }}
            resources={cars}
            events={bookings}
            resourceOrder="title"
            selectable={true}
            dayHeaders={true}
            selectMirror={true}
            selectOverlap={false}
            eventOverlap={true}
            slotMinWidth={zoomLevels[currentZoomIndex].slotMinWidth}
            slotDuration={{ hours: 1 }}
            slotLabelInterval={{ days: 1 }}
            slotLabelFormat={{ weekday: 'short', day: 'numeric' }}
            slotMinTime="00:00:00"
            slotMaxTime="24:00:00"
            eventTimeFormat={{ hour: '2-digit', minute: '2-digit', hour12: false }}
            height="calc(100vh - 200px)"
            aspectRatio={1.8}
            scrollTime="00:00:00"
            scrollTimeReset={false}
            editable={true}
            droppable={true}
            eventResizableFromStart={true}
            eventDurationEditable={true}
            eventStartEditable={true}
            dragScroll={true}
            eventConstraint={{ start: '2024-01-01', end: '2030-12-31' }}
            validRange={{ start: '2024-01-01', end: '2030-12-31' }}
            dayMaxEvents={false}
            moreLinkClick="popover"
            eventDisplay="block"
            eventTextColor="#ffffff"
            allDaySlot={false}
          />
        </div>
      </div>
    </div>
  );
};

export default BelegungsplanTest;