import FullCalendar from "@fullcalendar/react";
import type { CalendarOptions } from "@fullcalendar/react";

import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import listPlugin from "@fullcalendar/react/list";
import ptBrLocale from "@fullcalendar/react/locales/pt-br";

import themePlugin from "@fullcalendar/react/themes/breezy";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/breezy/theme.css";
import "@fullcalendar/react/themes/breezy/palettes/rose.css";

import styles from "./Calendario.module.scss";

const calendarOptions: CalendarOptions = {
  plugins: [themePlugin, dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],

  initialView: "dayGridMonth",
  locale: ptBrLocale,
  height: "auto",
  fixedWeekCount: false,
  dayMaxEvents: 1,
  editable: false,
  selectable: true,

  headerToolbar: {
    left: "title",
    right: "today prev,next",
  },

  events: [
    { title: "Inventário", date: "2026-11-05", color: "#8e1a21" },
    { title: "Pagamento de fornecedor", date: "2026-11-10", color: "#2563eb" },
  ],

  eventDisplay: "list-item",

  dayCellClass: (state) => (state.isToday ? `${styles.celula} ${styles.celulaHoje}` : styles.celula),
  toolbarClass: styles.semFundo,
  eventClick: (info) => {
    alert(`Evento: ${info.event.title}`);
  },
};

export default function Calendario() {
  return (
    <section className={styles.calendario}>
      <div className={styles.calendarioContainer}>
        <h2>Calendário</h2>
        <FullCalendar {...calendarOptions} colorScheme='light' className={styles.semFundo} />
      </div>
    </section>
  );
}
