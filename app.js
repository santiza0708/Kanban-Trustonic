/* trustonic-kanban/app.js */

// Initial Data Structures
const DEFAULT_INITIATIVES = [
  {
    id: "Finalizado",
    name: "Finalizado",
    cell: "Requerimientos Finalizados"
  },
  {
    id: "10767",
    name: "Extensión Proyecto Celulares",
    cell: "JDA / Integraciones"
  },
  {
    id: "11126",
    name: "Evolutivos Gestor IMEI",
    cell: "Gestor IMEI"
  },
  {
    id: "10889",
    name: "Proceso Notificaciones Trustonic",
    cell: "PeopleSoft"
  },
  {
    id: "DigiStock",
    name: "Evolutivos DIGISTOCK",
    cell: "Célula DIGISTOCK"
  },
  {
    id: "11113",
    name: "Disponiblizar Data Gestor IMEI",
    cell: "Power BI / Reportes"
  },
  {
    id: "10978",
    name: "Habilitación de bloqueo de Dispositivos por Hurto",
    cell: "Integración Trustonic - Póliza SURA"
  },
  {
    id: "Requerimientos",
    name: "Requerimientos",
    cell: "Integraciones / PeopleSoft"
  },
  {
    id: "SinAsignar",
    name: "Sin Asignar",
    cell: "Pendiente de Clasificación"
  },
  {
    id: "CRM",
    name: "Evolutivos CRM",
    cell: "Célula CRM"
  }
];

const DEFAULT_TASKS = [
  {
    id: "task-1",
    rf: "RF 2.10",
    title: "Mejora del query: CK_AR_BLOQUEO_CELULAR",
    initiativeId: "Finalizado",
    originalInitiativeId: "Requerimientos",
    priority: "Baja",
    status: "Hecho",
    progress: 100,
    subGroup: "Requerimientos",
    month: "May 2026",
    functionalDesc: "El query CK_AR_BLOQUEO_CELULAR debe permitir consultar registros por un rango de fechas (fecha inicio – fecha fin), reemplazando el filtro actual que solo permite búsqueda por día exacto."
  },
  {
    id: "task-2",
    rf: "RF 2.6",
    title: "Cumplimiento de la Ley 2300 en el envío de notificaciones",
    initiativeId: "Finalizado",
    originalInitiativeId: "10889",
    priority: "Alta",
    status: "Hecho",
    progress: 100,
    month: "Jun 2026",
    functionalDesc: "Todas las notificaciones hacia el cliente (SMS, correo) deben enviarse únicamente dentro de los horarios y días permitidos por la Ley 2300. Las notificaciones fuera de horario deben encolarse y despacharse automáticamente en el siguiente momento habilitado. El sistema debe dejar trazabilidad de cada notificación enviada o encolada."
  },
  {
    id: "task-3",
    rf: "RF 2.11",
    title: "Ajuste del proceso People ante clientes no registrados en el Gestor de IMEI",
    initiativeId: "SinAsignar",
    originalInitiativeId: "SinAsignar",
    priority: "Baja",
    status: "Pendiente",
    progress: 0,
    month: "Sep 2026",
    functionalDesc: "El proceso automático de Notificación desde people solo debe gestionar y ejecutar acciones sobre los clientes y equipos que apliquen según sus marcas en el sistema, excluyendo automáticamente los que no cumplan los criterios"
  },
  {
    id: "task-4",
    rf: "RF 2.4",
    title: "Envío automático del Documento de Reserva de Dominio al cliente",
    initiativeId: "SinAsignar",
    originalInitiativeId: "SinAsignar",
    priority: "Alta",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "Una vez confirmada la entrega del equipo al cliente, el sistema debe generar y enviar automáticamente el Documento de Reserva de Dominio por el canal correspondiente. El documento debe incluir la información del equipo, el plan y la confirmación de financiación 20 Minutos. Se debe tener en cuenta los cambios, devoluciones."
  },
  {
    id: "task-5",
    rf: "RF 2.8",
    title: "Extensión del alcance a ventas por despachos (JDA / WMS)",
    initiativeId: "10767",
    originalInitiativeId: "10767",
    priority: "Baja",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "La solución debe contemplar los despachos de equipos celulares gestionados a través de JDA (WMS), de forma equivalente a como opera con DigiStock. Todos los canales de venta, incluyendo la modalidad de cliente recoge, deben operar bajo los mismos lineamientos de registro, trazabilidad y control del IMEI."
  },
  {
    id: "task-6",
    rf: "RF 2.2",
    title: "Visualización del estado del equipo celular en el CRM de Cartera",
    initiativeId: "CRM",
    originalInitiativeId: "CRM",
    priority: "Alta",
    status: "Pendiente",
    progress: 0,
    month: "Jun 2026",
    functionalDesc: "El CRM de Cartera debe mostrar el estado actual del equipo celular asociado a una factura (estado previo a Trustonic). Esta funcionalidad aplica únicamente para facturas con equipos celulares y debe estar disponible para los agentes de cartera durante su gestión."
  },
  {
    id: "task-7",
    rf: "RF 2.14",
    title: "Uso de cuenta de servicio genérica para las integraciones",
    initiativeId: "Finalizado",
    originalInitiativeId: "Requerimientos",
    priority: "Baja",
    status: "Hecho",
    progress: 100,
    subGroup: "Requerimientos",
    month: "Jun 2026",
    functionalDesc: "Las integraciones entre los sistemas involucrados (DigiStock, Gestor de IMEI, Trustonic) deben operar con una cuenta de servicio genérica, en reemplazo de la cuenta personal laboral utilizada actualmente."
  },
  {
    id: "task-8",
    rf: "RF 2.3",
    title: "Encolamiento y reprocesamiento automático de peticiones fallidas",
    initiativeId: "DigiStock",
    originalInitiativeId: "DigiStock",
    priority: "Alta",
    status: "En progreso",
    progress: 50,
    month: "Jul 2026",
    functionalDesc: "Cuando una petición entre sistemas falle por indisponibilidad o error transitorio, el sistema debe encolarla automáticamente y reprocesarla una vez el servicio se restablezca. Se deben diferenciar los errores transitorios (reintentables) de los errores definitivos (no reintentables), y garantizar que no se generen duplicidades en el reproceso."
  },
  {
    id: "task-9",
    rf: "RF 2.13",
    title: "Recepción de notificaciones de Trustonic mediante Webhook",
    initiativeId: "SinAsignar",
    originalInitiativeId: "SinAsignar",
    priority: "Baja",
    status: "Pendiente",
    progress: 0,
    month: "Sep 2026",
    functionalDesc: "Implementar un mecanismo de recepción de notificaciones entrantes desde Trustonic (Webhook), que permita conocer de forma asíncrona el estado de las acciones procesadas por el proveedor."
  },
  {
    id: "task-10",
    rf: "RF 2.15",
    title: "Visualización del estado actual del equipo en Trustonic desde el Gestor de IMEI",
    initiativeId: "11126",
    originalInitiativeId: "11126",
    priority: "Crítica",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "El Gestor de IMEI debe mostrar el estado actual de cada equipo en Trustonic (activo, bloqueado, desbloqueado, pendiente, entre otros), consultado a través de la integración con el proveedor."
  },
  {
    id: "task-11",
    rf: "RF 2.20",
    title: "Registro del origen de las acciones en el Gestor de IMEI (API vs Manual)",
    initiativeId: "11126",
    originalInitiativeId: "11126",
    priority: "Crítica",
    status: "Pendiente",
    progress: 0,
    month: "Sep 2026",
    functionalDesc: "Cada acción registrada en el Gestor debe indicar si fue ejecutada a través de la API (automático) o de forma manual por un usuario desde la aplicación. Este dato debe quedar visible en el historial del equipo, en las pantallas del Gestor y en los reportes exportables."
  },
  {
    id: "task-12",
    rf: "RF 2.19",
    title: "Validación del estado en Trustonic antes de ejecutar una acción",
    initiativeId: "11126",
    originalInitiativeId: "11126",
    priority: "Alta",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "Antes de ejecutar cualquier acción sobre un equipo, el Gestor debe consultar y guardar el estado actual del equipo en Trustonic. Si el estado no es compatible con la acción solicitada, esta no debe ejecutarse y debe quedar pendiente para reintento automático. No se permite ejecutar una acción sobre un equipo cuyo estado en Trustonic no lo permita."
  },
  {
    id: "task-13",
    rf: "RF 2.17",
    title: "Cargue masivo de registros en el Gestor de IMEI",
    initiativeId: "11126",
    originalInitiativeId: "11126",
    priority: "Media",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "El Gestor de IMEI debe permitir cargar múltiples registros simultáneamente a través de un archivo (Excel o CSV), incluyendo todos los campos disponibles en el registro individual."
  },
  {
    id: "task-14",
    rf: "RF 2.16",
    title: "Eliminación controlada de registros en el Gestor de IMEI con trazabilidad",
    initiativeId: "11126",
    originalInitiativeId: "11126",
    priority: "Media",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "El Gestor de IMEI debe permitir eliminar registros de forma lógica (sin borrado físico), conservando el historial para auditoría. Toda eliminación debe requerir una justificación obligatoria por parte del usuario y registrar el identificador de quien ejecutó la acción y la fecha y hora."
  },
  {
    id: "task-15",
    rf: "RF 2.21",
    title: "Visibilidad de observaciones manuales en todas las vistas y reportes",
    initiativeId: "11126",
    originalInitiativeId: "11126",
    priority: "Baja",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "Cuando un usuario diligencie el campo de observaciones de forma manual, esta información debe estar disponible en las pantallas del Gestor y en todos los reportes y exportaciones. Las observaciones manuales deben diferenciarse de las generadas automáticamente por el sistema."
  },
  {
    id: "task-16",
    rf: "RF 2.7",
    title: "Disponibilización de datos del Gestor de IMEI hacia Power BI",
    initiativeId: "11113",
    originalInitiativeId: "11113",
    priority: "Alta",
    status: "Pendiente",
    progress: 0,
    month: "Sep 2026",
    functionalDesc: "Los datos del Gestor de IMEI deben estar disponibles para ser consumidos desde Power BI. La información debe mantenerse actualizada y el acceso debe estar restringido a los perfiles autorizados."
  },
  {
    id: "task-17",
    rf: "RF 2.5",
    title: "Gestión automática de anulaciones, devoluciones y cambios mano a mano",
    initiativeId: "DigiStock",
    originalInitiativeId: "DigiStock",
    priority: "Crítica",
    status: "En progreso",
    progress: 50,
    month: "Jul 2026",
    functionalDesc: "Ante una anulación o devolución, el sistema debe ejecutar la baja y liberación de la licencia del equipo en Trustonic de forma automática. Para cambios mano a mano, el flujo debe primero dar de baja el equipo que retorna el cliente y luego enrolar el nuevo dispositivo entregado, respetando ese orden de operaciones."
  },
  {
    id: "task-18",
    rf: "RF 2.9",
    title: "Validación de IMEI y clasificación de errores",
    initiativeId: "DigiStock",
    originalInitiativeId: "DigiStock",
    priority: "Alta",
    status: "En progreso",
    progress: 50,
    month: "Jul 2026",
    functionalDesc: "El IMEI ingresado corresponda a un valor numérico de exactamente 15 dígitos y que no contenga letras antes de procesar la transacción."
  },
  {
    id: "task-19",
    rf: "RF 2.18",
    title: "Envío registro solo de marcas que se pueden bloquear",
    initiativeId: "SinAsignar",
    originalInitiativeId: "SinAsignar",
    priority: "Alta",
    status: "Pendiente",
    progress: 0,
    month: "Jul 2026",
    functionalDesc: "Filtrar el envío a Trustonic para Registro únicamente las marcas compatibles con marca bloqueo. Las marcas que no apliquen no deben generar consumo de la integración ni reintentos."
  },
  {
    id: "task-20",
    rf: "RF 2.1",
    title: "Consistencia de la factura con 14 dígitos en los sistemas de información",
    initiativeId: "SinAsignar",
    originalInitiativeId: "SinAsignar",
    priority: "Media",
    status: "Pendiente",
    progress: 0,
    month: "Ago 2026",
    functionalDesc: "Todos los sistemas involucrados (PeopleSoft, página 20 Minutos y Gestor de IMEI) deben operar con el número completo de factura de 14 dígitos. Se debe garantizar la trazabilidad de registros históricos creados con 11 dígitos, asegurando que la información no se pierda y que los sistemas mantengan coherencia entre sí."
  },
  {
    id: "task-21",
    rf: "RF 2.12",
    title: "Registro de múltiples IMEI asociados a una misma factura",
    initiativeId: "SinAsignar",
    originalInitiativeId: "SinAsignar",
    priority: "Media",
    status: "Pendiente",
    progress: 0,
    month: "Sep 2026",
    functionalDesc: "El sistema debe permitir que una factura tenga asociados más de un IMEI (varios equipos celulares por factura). Esta relación debe reflejarse en todos los módulos involucrados y cada IMEI debe poder gestionarse de forma independiente."
  },
  {
    id: "task-22",
    rf: "RF 2.22",
    title: "Habilitación de bloqueo de Dispositivos por Hurto (Póliza SURA)",
    initiativeId: "Finalizado",
    originalInitiativeId: "10978",
    priority: "Alta",
    status: "Hecho",
    progress: 100,
    functionalDesc: "Permite habilitar el flujo de bloqueo de dispositivos por concepto de hurto bajo el esquema de pólizas SURA, integrando los sistemas de reporte de siniestros."
  }
];

// App State & Permissions (index.html is Read-Only, admin.html is Edit Mode)
const isAdmin = window.location.href.includes("admin.html");
let initiatives = [];
let tasks = [];
let activeInitiativeFilter = "all"; // Top filter card selection
let activeStatusFilter = "all"; // Top KPI card selection
let collapsedInitiatives = {}; // Collapsed swimlanes tracking

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  if (!isAdmin) {
    document.body.classList.add("read-only");
  }
  loadData();
  populateInitiativeOptions();
  renderInitiativeFilters();
  renderBoard();
  calculateKPIs();
});

// Load data from localStorage or fallback to defaults
function loadData() {
  const CURRENT_VERSION = "v2.2";
  const localVersion = localStorage.getItem("trustonic_version");
  
  if (localVersion !== CURRENT_VERSION) {
    localStorage.removeItem("trustonic_initiatives");
    localStorage.removeItem("trustonic_tasks");
    localStorage.removeItem("trustonic_collapsed_initiatives");
    localStorage.setItem("trustonic_version", CURRENT_VERSION);
  }

  const localInitiatives = localStorage.getItem("trustonic_initiatives");
  const localTasks = localStorage.getItem("trustonic_tasks");
  const localCollapsed = localStorage.getItem("trustonic_collapsed_initiatives");

  if (localInitiatives) {
    initiatives = JSON.parse(localInitiatives);
  } else {
    initiatives = [...DEFAULT_INITIATIVES];
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  }

  // Migrate initiative "10707" to "10767"
  let initiativesModified = false;
  initiatives.forEach(i => {
    if (i.id === "10707") {
      i.id = "10767";
      initiativesModified = true;
    }
  });
  if (initiativesModified) {
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  }

  // Migrate initiative "Implementado" to "Finalizado"
  let implementadoModified = false;
  initiatives.forEach(i => {
    if (i.id === "Implementado") {
      i.id = "Finalizado";
      i.name = "Finalizado";
      implementadoModified = true;
    }
  });
  if (implementadoModified) {
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  }

  // Ensure "11113" exists in initiatives
  if (!initiatives.some(i => i.id === "11113")) {
    const sinAsignarIdx = initiatives.findIndex(i => i.id === "SinAsignar");
    const newInitObj = {
      id: "11113",
      name: "Disponiblizar Data Gestor IMEI",
      cell: "Power BI / Reportes"
    };
    if (sinAsignarIdx !== -1) {
      initiatives.splice(sinAsignarIdx, 0, newInitObj);
    } else {
      initiatives.push(newInitObj);
    }
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));

    // Move RF 2.7 (task-16) to 11113 if it was in 11126
    if (localTasks) {
      const parsedTasks = JSON.parse(localTasks);
      parsedTasks.forEach(t => {
        if (t.rf === "RF 2.7" && (t.initiativeId === "11126" || t.originalInitiativeId === "11126")) {
          t.initiativeId = "11113";
          t.originalInitiativeId = "11113";
        }
      });
      localStorage.setItem("trustonic_tasks", JSON.stringify(parsedTasks));
    }
  }

  // Ensure "10978" exists in initiatives
  if (!initiatives.some(i => i.id === "10978")) {
    const sinAsignarIdx = initiatives.findIndex(i => i.id === "SinAsignar");
    const newInitObj = {
      id: "10978",
      name: "Habilitación de bloqueo de Dispositivos por Hurto",
      cell: "Integración Trustonic - Póliza SURA"
    };
    if (sinAsignarIdx !== -1) {
      initiatives.splice(sinAsignarIdx, 0, newInitObj);
    } else {
      initiatives.push(newInitObj);
    }
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  }

  // Ensure "Requerimientos" exists in initiatives
  if (!initiatives.some(i => i.id === "Requerimientos")) {
    const sinAsignarIdx = initiatives.findIndex(i => i.id === "SinAsignar");
    const newInitObj = {
      id: "Requerimientos",
      name: "Requerimientos",
      cell: "Integraciones / PeopleSoft"
    };
    if (sinAsignarIdx !== -1) {
      initiatives.splice(sinAsignarIdx, 0, newInitObj);
    } else {
      initiatives.push(newInitObj);
    }
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  }

  // Ensure "SinAsignar" exists in initiatives
  if (!initiatives.some(i => i.id === "SinAsignar")) {
    const FinalizadoIdx = initiatives.findIndex(i => i.id === "Finalizado");
    const sinAsignarObj = {
      id: "SinAsignar",
      name: "Sin Asignar",
      cell: "Pendiente de Clasificación"
    };
    if (FinalizadoIdx !== -1) {
      initiatives.splice(FinalizadoIdx, 0, sinAsignarObj);
    } else {
      initiatives.push(sinAsignarObj);
    }
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  }

  // Ensure "Finalizado" exists in initiatives
  if (!initiatives.some(i => i.id === "Finalizado")) {
    initiatives.push({
      id: "Finalizado",
      name: "Finalizado",
      cell: "Requerimientos Finalizados"
    });
    localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  }

  if (localTasks) {
    tasks = JSON.parse(localStorage.getItem("trustonic_tasks"));
    
    // Migrate task initiativeIds and originalInitiativeIds from "Implementado" to "Finalizado"
    let tasksImplementadoModified = false;
    tasks.forEach(t => {
      if (t.initiativeId === "Implementado") {
        t.initiativeId = "Finalizado";
        tasksImplementadoModified = true;
      }
      if (t.originalInitiativeId === "Implementado") {
        t.originalInitiativeId = "Finalizado";
        tasksImplementadoModified = true;
      }
    });
    if (tasksImplementadoModified) {
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }
    
    // Migrate task initiativeIds and originalInitiativeIds from "10707" to "10767"
    let tasksModified = false;
    tasks.forEach(t => {
      if (t.initiativeId === "10707") {
        t.initiativeId = "10767";
        tasksModified = true;
      }
      if (t.originalInitiativeId === "10707") {
        t.originalInitiativeId = "10767";
        tasksModified = true;
      }
    });
    if (tasksModified) {
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }
    
    // Ensure task-2 (RF 2.6) is moved to Finalizado
    let task2Migrated = false;
    tasks.forEach(t => {
      if (t.rf === "RF 2.6" && t.initiativeId === "10889") {
        t.initiativeId = "Finalizado";
        t.originalInitiativeId = "10889";
        t.status = "Hecho";
        t.progress = 100;
        task2Migrated = true;
      }
    });
    if (task2Migrated) {
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }

    // Ensure task-22 (RF 2.22) exists for SURA policy
    if (!tasks.some(t => t.id === "task-22" || t.rf === "RF 2.22")) {
      tasks.push({
        id: "task-22",
        rf: "RF 2.22",
        title: "Habilitación de bloqueo de Dispositivos por Hurto (Póliza SURA)",
        initiativeId: "Finalizado",
        originalInitiativeId: "10978",
        priority: "Alta",
        status: "Hecho",
        progress: 100
      });
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }

    // Ensure task-22 (RF 2.22) has the correct originalInitiativeId (10978)
    let task22Migrated = false;
    tasks.forEach(t => {
      if ((t.id === "task-22" || t.rf === "RF 2.22") && t.originalInitiativeId !== "10978") {
        t.originalInitiativeId = "10978";
        task22Migrated = true;
      }
    });
    if (task22Migrated) {
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }

    // Migrate task-1 (RF 2.10) and task-7 (RF 2.14) to have subGroup: "Requerimientos" and originalInitiativeId: "Requerimientos"
    let subGroupMigrated = false;
    tasks.forEach(t => {
      if ((t.id === "task-1" || t.rf === "RF 2.10" || t.id === "task-7" || t.rf === "RF 2.14") && (t.subGroup !== "Requerimientos" || t.originalInitiativeId !== "Requerimientos")) {
        t.subGroup = "Requerimientos";
        t.originalInitiativeId = "Requerimientos";
        subGroupMigrated = true;
      }
    });
    if (subGroupMigrated) {
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }
    
    // Safety check to ensure all tasks have originalInitiativeId
    let migrated = false;
    tasks.forEach(t => {
      if (!t.originalInitiativeId) {
        t.originalInitiativeId = t.initiativeId === "Finalizado" ? "10889" : t.initiativeId;
        migrated = true;
      }
    });
    if (migrated) {
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }

    // Sincronizar tareas existentes con las descripciones y códigos RF del PDF oficial (Fase II Trustonic)
    let pdfSyncModified = false;
    const taskUpdates = {
      "task-1": { rf: "RF 2.10", title: "Mejora del query: CK_AR_BLOQUEO_CELULAR", desc: "El query CK_AR_BLOQUEO_CELULAR debe permitir consultar registros por un rango de fechas (fecha inicio – fecha fin), reemplazando el filtro actual que solo permite búsqueda por día exacto." },
      "task-2": { rf: "RF 2.6", title: "Cumplimiento de la Ley 2300 en el envío de notificaciones", desc: "Todas las notificaciones hacia el cliente (SMS, correo) deben enviarse únicamente dentro de los horarios y días permitidos por la Ley 2300. Las notificaciones fuera de horario deben encolarse y despacharse automáticamente en el siguiente momento habilitado. El sistema debe dejar trazabilidad de cada notificación enviada o encolada." },
      "task-3": { rf: "RF 2.11", title: "Ajuste del proceso People ante clientes no registrados en el Gestor de IMEI", desc: "El proceso automático de Notificación desde people solo debe gestionar y ejecutar acciones sobre los clientes y equipos que apliquen según sus marcas en el sistema, excluyendo automáticamente los que no cumplan los criterios" },
      "task-4": { rf: "RF 2.4", title: "Envío automático del Documento de Reserva de Dominio al cliente", desc: "Una vez confirmada la entrega del equipo al cliente, el sistema debe generar y enviar automáticamente el Documento de Reserva de Dominio por el canal correspondiente. El documento debe incluir la información del equipo, el plan y la confirmación de financiación 20 Minutos. Se debe tener en cuenta los cambios, devoluciones." },
      "task-5": { rf: "RF 2.8", title: "Extensión del alcance a ventas por despachos (JDA / WMS)", desc: "La solución debe contemplar los despachos de equipos celulares gestionados a través de JDA (WMS), de forma equivalente a como opera con DigiStock. Todos los canales de venta, incluyendo la modalidad de cliente recoge, deben operar bajo los mismos lineamientos de registro, trazabilidad y control del IMEI." },
      "task-6": { rf: "RF 2.2", title: "Visualización del estado del equipo celular en el CRM de Cartera", desc: "El CRM de Cartera debe mostrar el estado actual del equipo celular asociado a una factura (estado previo a Trustonic). Esta funcionalidad aplica únicamente para facturas con equipos celulares y debe estar disponible para los agentes de cartera durante su gestión." },
      "task-7": { rf: "RF 2.14", title: "Uso de cuenta de servicio genérica para las integraciones", desc: "Las integraciones entre los sistemas involucrados (DigiStock, Gestor de IMEI, Trustonic) deben operar con una cuenta de servicio genérica, en reemplazo de la cuenta personal laboral utilizada actualmente." },
      "task-8": { rf: "RF 2.3", title: "Encolamiento y reprocesamiento automático de peticiones fallidas", desc: "Cuando una petición entre sistemas falle por indisponibilidad o error transitorio, el sistema debe encolarla automáticamente y reprocesarla una vez el servicio se restablezca. Se deben diferenciar los errores transitorios (reintentables) de los errores definitivos (no reintentables), y garantizar que no se generen duplicidades en el reproceso." },
      "task-9": { rf: "RF 2.13", title: "Recepción de notificaciones de Trustonic mediante Webhook", desc: "Implementar un mecanismo de recepción de notificaciones entrantes desde Trustonic (Webhook), que permita conocer de forma asíncrona el estado de las acciones procesadas por el proveedor." },
      "task-10": { rf: "RF 2.15", title: "Visualización del estado actual del equipo en Trustonic desde el Gestor de IMEI", desc: "El Gestor de IMEI debe mostrar el estado actual de cada equipo en Trustonic (activo, bloqueado, desbloqueado, pendiente, entre otros), consultado a través de la integración con el proveedor." },
      "task-11": { rf: "RF 2.20", title: "Registro del origen de las acciones en el Gestor de IMEI (API vs Manual)", desc: "Cada acción registrada en el Gestor debe indicar si fue ejecutada a través de la API (automático) o de forma manual por un usuario desde la aplicación. Este dato debe quedar visible en el historial del equipo, en las pantallas del Gestor y en los reportes exportables." },
      "task-12": { rf: "RF 2.19", title: "Validación del estado en Trustonic antes de ejecutar una acción", desc: "Antes de ejecutar cualquier acción sobre un equipo, el Gestor debe consultar y guardar el estado actual del equipo en Trustonic. Si el estado no es compatible con la acción solicitada, esta no debe ejecutarse y debe quedar pendiente para reintento automático. No se permite ejecutar una acción sobre un equipo cuyo estado en Trustonic no lo permita." },
      "task-13": { rf: "RF 2.17", title: "Cargue masivo de registros en el Gestor de IMEI", desc: "El Gestor de IMEI debe permitir cargar múltiples registros simultáneamente a través de un archivo (Excel o CSV), incluyendo todos los campos disponibles en el registro individual." },
      "task-14": { rf: "RF 2.16", title: "Eliminación controlada de registros en el Gestor de IMEI con trazabilidad", desc: "El Gestor de IMEI debe permitir eliminar registros de forma lógica (sin borrado físico), conservando el historial para auditoría. Toda eliminación debe requerir una justificación obligatoria por parte del usuario y registrar el identificador de quien ejecutó la acción y la fecha y hora." },
      "task-15": { rf: "RF 2.21", title: "Visibilidad de observaciones manuales en todas las vistas y reportes", desc: "Cuando un usuario diligencie el campo de observaciones de forma manual, esta información debe estar disponible en las pantallas del Gestor y en todos los reportes y exportaciones. Las observaciones manuales deben diferenciarse de las generadas automáticamente por el sistema." },
      "task-16": { rf: "RF 2.7", title: "Disponibilización de datos del Gestor de IMEI hacia Power BI", desc: "Los datos del Gestor de IMEI deben estar disponibles para ser consumidos desde Power BI. La información debe mantenerse actualizada y el acceso debe estar restringido a los perfiles autorizados." },
      "task-17": { rf: "RF 2.5", title: "Gestión automática de anulaciones, devoluciones y cambios mano a mano", desc: "Ante una anulación o devolución, el sistema debe ejecutar la baja y liberación de la licencia del equipo en Trustonic de forma automática. Para cambios mano a mano, el flujo debe primero dar de baja el equipo que retorna el cliente y luego enrolar el nuevo dispositivo entregado, respetando ese orden de operaciones." },
      "task-18": { rf: "RF 2.9", title: "Validación de IMEI y clasificación de errores", desc: "El IMEI ingresado corresponda a un valor numérico de exactamente 15 dígitos y que no contenga letras antes de procesar la transacción." },
      "task-19": { rf: "RF 2.18", title: "Envío registro solo de marcas que se pueden bloquear", desc: "Filtrar el envío a Trustonic para Registro únicamente las marcas compatibles con marca bloqueo. Las marcas que no apliquen no deben generar consumo de la integración ni reintentos." },
      "task-20": { rf: "RF 2.1", title: "Consistencia de la factura con 14 dígitos en los sistemas de información", desc: "Todos los sistemas involucrados (PeopleSoft, página 20 Minutos y Gestor de IMEI) deben operar con el número completo de factura de 14 dígitos. Se debe garantizar la trazabilidad de registros históricos creados con 11 dígitos, asegurando que la información no se pierda y que los sistemas mantengan coherencia entre sí." },
      "task-21": { rf: "RF 2.12", title: "Registro de múltiples IMEI asociados a una misma factura", desc: "El sistema debe permitir que una factura tenga asociados más de un IMEI (varios equipos celulares por factura). Esta relación debe reflejarse en todos los módulos involucrados y cada IMEI debe poder gestionarse de forma independiente." },
      "task-22": { rf: "RF 2.22", title: "Habilitación de bloqueo de Dispositivos por Hurto (Póliza SURA)", desc: "Permite habilitar el flujo de bloqueo de dispositivos por concepto de hurto bajo el esquema de pólizas SURA, integrando los sistemas de reporte de siniestros." }
    };

    tasks.forEach(t => {
      if (taskUpdates[t.id]) {
        const update = taskUpdates[t.id];
        t.rf = update.rf;
        t.title = update.title;
        t.functionalDesc = update.desc;
        pdfSyncModified = true;
      }
    });

    if (pdfSyncModified) {
      localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
    }
  } else {
    tasks = [...DEFAULT_TASKS];
    localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
  }

  if (localCollapsed) {
    collapsedInitiatives = JSON.parse(localCollapsed);
  }
}

// Save data to localStorage
function saveData() {
  localStorage.setItem("trustonic_initiatives", JSON.stringify(initiatives));
  localStorage.setItem("trustonic_tasks", JSON.stringify(tasks));
  localStorage.setItem("trustonic_collapsed_initiatives", JSON.stringify(collapsedInitiatives));
}

// Reset data to defaults
function resetInitialData() {
  if (confirm("¿Está seguro de que desea restablecer todos los datos a la versión inicial? Perderá los requerimientos creados y modificaciones hechas.")) {
    localStorage.removeItem("trustonic_initiatives");
    localStorage.removeItem("trustonic_tasks");
    collapsedInitiatives = {};
    activeInitiativeFilter = "all";
    loadData();
    populateInitiativeOptions();
    renderInitiativeFilters();
    renderBoard();
    calculateKPIs();
  }
}

// Populates Initiative Select element in modal
function populateInitiativeOptions() {
  const select = document.getElementById("modal-task-initiative");
  select.innerHTML = "";
  initiatives.forEach(init => {
    const option = document.createElement("option");
    option.value = init.id;
    option.textContent = init.id === "Finalizado" ? init.name : `${init.name} (${init.cell})`;
    select.appendChild(option);
  });
}

// Calculate KPIs panel values
function calculateKPIs() {
  const total = tasks.length;
  
  if (total === 0) {
    updateKPIUI(0, 0, 0, 0, 0);
    return;
  }

  let totalProgressPct = 0;
  let countPendiente = 0;
  let countProgreso = 0;
  let countHecho = 0;

  tasks.forEach(task => {
    totalProgressPct += Number(task.progress || 0);
    
    // Tasks in "Finalizado" are automatically "Hecho"
    if (task.initiativeId === "Finalizado") {
      countHecho++;
    } else {
      if (task.status === "Pendiente") countPendiente++;
      else if (task.status === "En progreso") countProgreso++;
      else if (task.status === "Hecho") countHecho++;
    }
  });

  const overallPct = Math.round(totalProgressPct / total);

  updateKPIUI(overallPct, countHecho, total, countPendiente, countProgreso);
}

function updateKPIUI(overallPct, completed, total, pendiente, progreso) {
  document.getElementById("kpi-overall-percentage").textContent = `${overallPct}%`;
  document.getElementById("kpi-progress-bar").style.width = `${overallPct}%`;
  document.getElementById("kpi-progress-details").textContent = `${completed} de ${total} requerimientos finalizados`;
  
  document.getElementById("kpi-count-pendiente").textContent = pendiente;
  document.getElementById("kpi-count-progreso").textContent = progreso;
  document.getElementById("kpi-count-hecho").textContent = completed;

  // Update active status filter card styling
  const cardPendiente = document.getElementById("kpi-card-pendiente");
  const cardProgreso = document.getElementById("kpi-card-progreso");
  const cardHecho = document.getElementById("kpi-card-hecho");
  
  if (cardPendiente) cardPendiente.classList.toggle("active", activeStatusFilter === "Pendiente");
  if (cardProgreso) cardProgreso.classList.toggle("active", activeStatusFilter === "En progreso");
  if (cardHecho) cardHecho.classList.toggle("active", activeStatusFilter === "Hecho");
}

// Toggle active status filter
window.toggleStatusFilter = function(status) {
  if (activeStatusFilter === status) {
    activeStatusFilter = "all";
  } else {
    activeStatusFilter = status;
  }
  calculateKPIs();
  renderBoard();
}

// Filter and search logic
function getFilteredTasks() {
  const searchQuery = document.getElementById("search-input").value.toLowerCase().trim();
  const priorityFilter = document.getElementById("priority-filter").value;

  return tasks.filter(task => {
    // Search match
    const matchesSearch = task.title.toLowerCase().includes(searchQuery) || 
                          task.rf.toLowerCase().includes(searchQuery);
    
    // Priority filter match
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;

    // Status filter match
    let matchesStatus = true;
    if (activeStatusFilter !== "all") {
      if (activeStatusFilter === "Hecho") {
        matchesStatus = task.initiativeId === "Finalizado" || task.status === "Hecho";
      } else {
        matchesStatus = task.initiativeId !== "Finalizado" && task.status === activeStatusFilter;
      }
    }

    return matchesSearch && matchesPriority && matchesStatus;
  });
}

// Re-render when inputs/filters change
function handleFiltersChange() {
  renderBoard();
}

// RENDER TOP INITIATIVE FILTER CARDS
function renderInitiativeFilters() {
  const container = document.getElementById("initiative-filters-container");
  if (!container) return;
  container.innerHTML = "";

  const colors = ["var(--brand-purple)", "var(--brand-blue)", "var(--brand-orange)", "var(--brand-gold)", "var(--brand-lime)"];
  
  initiatives.forEach((init, idx) => {
    let initTasksCount = 0;
    let initCompleted = 0;
    let initProgressPct = 0;
    let borderLeftColor = "";
    let code = "";

    if (init.id === "Finalizado") {
      initTasksCount = tasks.filter(t => t.initiativeId === "Finalizado").length;
      initCompleted = initTasksCount;
      initProgressPct = initTasksCount > 0 ? 100 : 0;
      borderLeftColor = "var(--color-hecho)";
      code = "HECHO";
    } else {
      const initTasks = tasks.filter(t => t.initiativeId === init.id);
      initTasksCount = initTasks.length;
      initCompleted = initTasks.filter(t => t.status === "Hecho").length;
      const initProgressSum = initTasks.reduce((sum, t) => sum + Number(t.progress || 0), 0);
      initProgressPct = initTasksCount > 0 ? Math.round(initProgressSum / initTasksCount) : 0;
      borderLeftColor = colors[idx % colors.length];
      code = init.id.slice(0, 5);
    }

    const isActive = activeInitiativeFilter === init.id;

    const card = document.createElement("div");
    card.className = `init-filter-card ${isActive ? "active" : ""}`;
    card.style.borderLeftColor = borderLeftColor;
    card.onclick = () => toggleInitiativeFilter(init.id);

    card.innerHTML = `
      <div class="init-filter-card-header">
        <span class="init-filter-card-title">${init.name}</span>
        <span class="init-filter-card-code">${code}</span>
      </div>
      <div class="init-filter-card-body">
        <span>${initCompleted}/${initTasksCount} RF hechos</span>
        <span class="init-filter-card-pct">${initProgressPct}%</span>
      </div>
      <div class="init-filter-card-progress-bar">
        <div class="init-filter-card-progress-fill ${initProgressPct === 100 ? 'done' : ''}" style="width: ${initProgressPct}%"></div>
      </div>
    `;
    container.appendChild(card);
  });
}

function toggleInitiativeFilter(id) {
  if (activeInitiativeFilter === id) {
    activeInitiativeFilter = "all"; // toggle off
  } else {
    activeInitiativeFilter = id; // toggle on
  }
  renderInitiativeFilters();
  renderBoard();
}

// Swimlane Drag and Drop Reordering Handlers
let draggedSwimlaneId = null;

function handleSwimlaneDragStart(e) {
  if (!isAdmin) {
    e.preventDefault();
    return;
  }
  draggedSwimlaneId = this.dataset.initiativeId;
  this.classList.add("swimlane-dragging");
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/swimlane-id", this.dataset.initiativeId);
}

function handleSwimlaneDragEnd(e) {
  this.classList.remove("swimlane-dragging");
  draggedSwimlaneId = null;
  document.querySelectorAll(".swimlane-container").forEach(el => {
    el.removeAttribute("draggable");
  });
}

function handleSwimlaneDragOver(e) {
  if (draggedSwimlaneId) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }
}

function handleSwimlaneDrop(e) {
  e.preventDefault();
  if (!isAdmin) return;
  const targetId = this.dataset.initiativeId;
  if (!draggedSwimlaneId || draggedSwimlaneId === targetId) return;

  const dragIdx = initiatives.findIndex(i => i.id === draggedSwimlaneId);
  const targetIdx = initiatives.findIndex(i => i.id === targetId);

  if (dragIdx !== -1 && targetIdx !== -1) {
    // Remove dragged item
    const [draggedItem] = initiatives.splice(dragIdx, 1);
    // Insert at target index
    initiatives.splice(targetIdx, 0, draggedItem);
    
    saveData();
    renderInitiativeFilters();
    renderBoard();
    calculateKPIs();
  }
}

// RENDER BOARD (Always grouped by containers horizontally)
function renderBoard() {
  const container = document.getElementById("board-container");
  container.innerHTML = "";
  
  const filteredTasks = getFilteredTasks();
  
  // Decide which initiatives to show
  let initsToShow = [];
  if (activeInitiativeFilter === "all") {
    // Show all initiatives, but filter out those that are fully completed (have completed tasks but 0 active tasks)
    initsToShow = initiatives.filter(init => {
      if (init.id === "Finalizado") return true;

      const activeTasks = tasks.filter(t => t.initiativeId === init.id);
      const completedTasks = tasks.filter(t => t.initiativeId === "Finalizado" && t.originalInitiativeId === init.id);

      // If it has completed tasks, but 0 active tasks, it is fully completed -> hide it
      if (completedTasks.length > 0 && activeTasks.length === 0) {
        return false;
      }
      return true;
    });
  } else {
    // Show only the selected initiative AND the "Finalizado" initiative
    initsToShow = initiatives.filter(i => i.id === activeInitiativeFilter || i.id === "Finalizado");
  }

  // If a filter is active, only show initiatives that actually have tasks matching the filter
  const isAnyFilterActive = activeStatusFilter !== "all" || 
                             document.getElementById("priority-filter").value !== "all" || 
                             document.getElementById("search-input").value.trim() !== "";

  if (isAnyFilterActive) {
    initsToShow = initsToShow.filter(init => {
      if (init.id === "Finalizado") {
        if (activeInitiativeFilter === "all" || activeInitiativeFilter === "Finalizado") {
          return filteredTasks.some(t => t.initiativeId === "Finalizado");
        } else {
          return filteredTasks.some(t => t.initiativeId === "Finalizado" && t.originalInitiativeId === activeInitiativeFilter);
        }
      } else {
        return filteredTasks.some(t => t.initiativeId === init.id);
      }
    });
  }

  const colors = ["var(--brand-purple)", "var(--brand-blue)", "var(--brand-orange)", "var(--brand-gold)", "var(--brand-lime)"];
  
  initsToShow.forEach((init, idx) => {
    // Tasks list for this container
    let containerTasks = [];
    if (init.id === "Finalizado") {
      if (activeInitiativeFilter === "all" || activeInitiativeFilter === "Finalizado") {
        containerTasks = filteredTasks.filter(t => t.initiativeId === "Finalizado");
      } else {
        // Only show implemented tasks belonging to the filtered initiative
        containerTasks = filteredTasks.filter(t => t.initiativeId === "Finalizado" && t.originalInitiativeId === activeInitiativeFilter);
      }
    } else {
      containerTasks = filteredTasks.filter(t => t.initiativeId === init.id);
    }

    // Initiative total/progress (calculated on all tasks currently in this container)
    let initAllTasks = [];
    if (init.id === "Finalizado") {
      if (activeInitiativeFilter === "all" || activeInitiativeFilter === "Finalizado") {
        initAllTasks = tasks.filter(t => t.initiativeId === "Finalizado");
      } else {
        initAllTasks = tasks.filter(t => t.initiativeId === "Finalizado" && t.originalInitiativeId === activeInitiativeFilter);
      }
    } else {
      initAllTasks = tasks.filter(t => t.initiativeId === init.id);
    }
    const initTasksCount = initAllTasks.length;
    const progressSum = initAllTasks.reduce((sum, t) => sum + Number(t.progress || 0), 0);
    const initProgressPct = initTasksCount > 0 ? Math.round(progressSum / initTasksCount) : 0;
    
    const completedTasksCount = init.id === "Finalizado" ? initTasksCount : initAllTasks.filter(t => t.status === "Hecho").length;
    const isCollapsed = collapsedInitiatives[init.id] || false;

    // Create Swimlane HTML block (No vertical columns inside, just one drop zone)
    const swimlaneEl = document.createElement("div");
    swimlaneEl.className = `swimlane-container ${isCollapsed ? "collapsed" : ""}`;
    swimlaneEl.dataset.initiativeId = init.id;

    // Pick indicator border color
    let headerBorderColor = "var(--color-pendiente)";
    if (init.id !== "Finalizado") {
      headerBorderColor = colors[idx % colors.length];
    } else {
      headerBorderColor = "var(--color-hecho)";
    }

    swimlaneEl.innerHTML = `
      <div class="swimlane-header" onclick="toggleSwimlane('${init.id}')" style="border-left: 6px solid ${headerBorderColor}">
        <div class="swimlane-info">
          <div class="swimlane-drag-handle" title="Arrastrar para reordenar contenedor">
            <i class="fa-solid fa-grip-vertical"></i>
          </div>
          <span class="swimlane-badge" style="background-color: ${init.id === 'Finalizado' ? 'var(--bg-hecho)' : 'var(--brand-yellow)'}; color: ${init.id === 'Finalizado' ? 'var(--color-hecho)' : 'var(--brand-black)'}">${init.id}</span>
          <div class="swimlane-title-wrapper">
            <h3>${init.name}</h3>
            <span class="swimlane-responsible">${init.cell}</span>
          </div>
        </div>
        <div class="swimlane-meta">
          <div class="swimlane-progress-wrapper">
            <span class="swimlane-progress-val">${initProgressPct}% PROGRESO</span>
            <div class="progress-bar-container" style="flex: 1; height: 6px;">
              <div class="progress-bar" style="width: ${initProgressPct}%; background: ${init.id === 'Finalizado' ? 'var(--color-hecho)' : ''}"></div>
            </div>
            <span class="swimlane-progress-text">${completedTasksCount}/${initTasksCount} RF</span>
          </div>
          <i class="fa-solid fa-chevron-down toggle-arrow"></i>
        </div>
      </div>
      
      <div class="swimlane-body">
        <div class="board-column" data-initiative="${init.id}">
          <div class="column-cards-container" id="cards-${init.id}"></div>
        </div>
      </div>
    `;

    container.appendChild(swimlaneEl);

    // Setup swimlane drag and drop events
    swimlaneEl.addEventListener("dragstart", handleSwimlaneDragStart);
    swimlaneEl.addEventListener("dragend", handleSwimlaneDragEnd);
    swimlaneEl.addEventListener("dragover", handleSwimlaneDragOver);
    swimlaneEl.addEventListener("drop", handleSwimlaneDrop);

    // Enable dragging only when clicking the grip handle (Admin mode only)
    const dragHandle = swimlaneEl.querySelector(".swimlane-drag-handle");
    if (dragHandle && isAdmin) {
      dragHandle.addEventListener("mousedown", (e) => {
        e.stopPropagation(); // Stop row click/collapse toggle
        swimlaneEl.setAttribute("draggable", "true");
      });
      dragHandle.addEventListener("mouseup", (e) => {
        e.stopPropagation();
        swimlaneEl.removeAttribute("draggable");
      });
      dragHandle.addEventListener("click", (e) => {
        e.stopPropagation(); // Stop row click/collapse toggle
      });
    }

    // Render cards inside the flex container
    const cardsContainer = swimlaneEl.querySelector(`#cards-${init.id}`);
    
    if (init.id === "Finalizado") {
      // Group tasks by subGroup or originalInitiativeId
      const grouped = {};
      const groupMeta = {};

      containerTasks.forEach(task => {
        if (task.subGroup) {
          const groupName = task.subGroup;
          if (!grouped[groupName]) {
            grouped[groupName] = [];
            groupMeta[groupName] = { name: groupName, isCustom: true };
          }
          grouped[groupName].push(task);
        } else {
          const origId = task.originalInitiativeId || "SinAsignar";
          if (!grouped[origId]) {
            grouped[origId] = [];
            const origInit = initiatives.find(i => i.id === origId) || { name: "Sin Asignar", cell: "Pendiente" };
            groupMeta[origId] = { id: origId, name: origInit.name, cell: origInit.cell, isCustom: false };
          }
          grouped[origId].push(task);
        }
      });

      // 1. Render custom groups first (e.g. "Requerimientos")
      Object.keys(grouped).forEach(groupKey => {
        if (groupMeta[groupKey].isCustom) {
          const subHeader = document.createElement("div");
          subHeader.className = "finalizado-group-header";
          subHeader.innerHTML = `
            <span class="swimlane-badge" style="background-color: var(--brand-purple); color: #ffffff; font-size: 0.65rem; padding: 0.1rem 0.4rem;">GRUPO</span>
            <span class="finalizado-group-title">${groupMeta[groupKey].name}</span>
          `;
          cardsContainer.appendChild(subHeader);

          grouped[groupKey].forEach(task => {
            cardsContainer.appendChild(createTaskCard(task));
          });
        }
      });

      // 2. Render regular initiative-based groups in order of initiatives
      initiatives.forEach(origInit => {
        if (origInit.id !== "Finalizado" && grouped[origInit.id] && !groupMeta[origInit.id].isCustom) {
          const subHeader = document.createElement("div");
          subHeader.className = "finalizado-group-header";
          subHeader.innerHTML = `
            <span class="swimlane-badge" style="background-color: var(--brand-yellow); color: var(--brand-black); font-size: 0.65rem; padding: 0.1rem 0.4rem;">${origInit.id}</span>
            <span class="finalizado-group-title">${origInit.name} (${origInit.cell})</span>
          `;
          cardsContainer.appendChild(subHeader);

          grouped[origInit.id].forEach(task => {
            cardsContainer.appendChild(createTaskCard(task));
          });
        }
      });

      // 3. Render tasks belonging to "SinAsignar" if any are completed and not in a custom group
      if (grouped["SinAsignar"] && grouped["SinAsignar"].length > 0 && !groupMeta["SinAsignar"].isCustom) {
        const origInit = initiatives.find(i => i.id === "SinAsignar") || { name: "Sin Asignar", cell: "Pendiente" };
        const subHeader = document.createElement("div");
        subHeader.className = "finalizado-group-header";
        subHeader.innerHTML = `
          <span class="swimlane-badge" style="background-color: var(--brand-yellow); color: var(--brand-black); font-size: 0.65rem; padding: 0.1rem 0.4rem;">SinAsignar</span>
          <span class="finalizado-group-title">${origInit.name} (${origInit.cell})</span>
        `;
        cardsContainer.appendChild(subHeader);

        grouped["SinAsignar"].forEach(task => {
          cardsContainer.appendChild(createTaskCard(task));
        });
      }
    } else {
      // Regular initiative container
      containerTasks.forEach(task => {
        cardsContainer.appendChild(createTaskCard(task));
      });
    }

    // Add empty placeholder if container is empty
    checkAndAddEmptyPlaceholder(cardsContainer);
  });

  // Setup Drag & Drop listeners
  setupDragAndDrop();
}

// Collapse / Expand Swimlane
window.toggleSwimlane = function(initId) {
  collapsedInitiatives[initId] = !collapsedInitiatives[initId];
  saveData();
  
  const swimlaneEl = document.querySelector(`.swimlane-container[data-initiative-id="${initId}"]`);
  if (swimlaneEl) {
    if (collapsedInitiatives[initId]) {
      swimlaneEl.classList.add("collapsed");
    } else {
      swimlaneEl.classList.remove("collapsed");
    }
  }
};

function checkAndAddEmptyPlaceholder(container) {
  if (container.children.length === 0) {
    const placeholder = document.createElement("div");
    placeholder.className = "empty-placeholder";
    placeholder.innerHTML = `
      <i class="fa-solid fa-folder-open"></i>
      <span>Sin requerimientos</span>
    `;
    container.appendChild(placeholder);
  }
}

// CREATE TASK CARD ELEMENT
function createTaskCard(task) {
  const card = document.createElement("div");
  card.className = "task-card";
  card.id = task.id;
  card.draggable = isAdmin;
  
  // Set card accent border color based on priority
  if (task.priority === "Crítica") card.style.borderLeftColor = "var(--color-critica)";
  else if (task.priority === "Alta") card.style.borderLeftColor = "var(--color-alta)";
  else if (task.priority === "Media") card.style.borderLeftColor = "var(--color-media)";
  else if (task.priority === "Baja") card.style.borderLeftColor = "var(--color-baja)";

  const initObj = initiatives.find(i => i.id === (task.initiativeId === "Finalizado" ? task.originalInitiativeId : task.initiativeId)) || { name: "Sin Iniciativa" };

  // Status icon
  let statusIcon = "fa-hourglass-start";
  let statusClass = "pendiente";
  if (task.initiativeId === "Finalizado") {
    statusIcon = "fa-circle-check";
    statusClass = "hecho";
  } else if (task.status === "En progreso") {
    statusIcon = "fa-arrows-spin fa-spin";
    statusClass = "progreso";
  } else if (task.status === "Hecho") {
    statusIcon = "fa-circle-check";
    statusClass = "hecho";
  }

  card.innerHTML = `
    <div class="card-header-row">
      <span class="rf-badge">${task.rf}</span>
      <div class="status-icon-badge ${statusClass}" title="${task.initiativeId === 'Finalizado' ? 'Finalizado' : task.status}">
        <i class="fa-solid ${statusIcon}"></i>
      </div>
    </div>
    
    <div class="card-body-text">${task.title}</div>
    
    <!-- Progress Indicator inside card -->
    <div class="card-progress-wrapper">
      <div class="card-progress-header">
        <span>Progreso</span>
        <span>${task.initiativeId === 'Finalizado' ? 100 : (task.progress || 0)}%</span>
      </div>
      <div class="card-progress-bg">
        <div class="card-progress-fill ${task.initiativeId === 'Finalizado' ? 'done' : ''}" style="width: ${task.initiativeId === 'Finalizado' ? 100 : (task.progress || 0)}%"></div>
      </div>
    </div>

    <!-- Functional Description -->
    ${task.functionalDesc ? `
      <div class="card-functional-desc-preview">
        <i class="fa-solid fa-file-invoice"></i> Ver descripción funcional
      </div>
      <div class="card-functional-desc-content">
        <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 0.5rem 0;">
        <p>${task.functionalDesc}</p>
      </div>
    ` : ''}

    <div class="card-footer">
      <div class="card-footer-meta"></div>
      <div class="card-actions-row">
        <button class="card-edit-btn admin-only" onclick="openEditModal('${task.id}')" title="Editar Requerimiento">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
      </div>
    </div>
  `;

  // Toggle expanded class on click (except edit button)
  card.addEventListener("click", (e) => {
    if (e.target.closest(".card-edit-btn")) return;
    if (task.functionalDesc) {
      card.classList.toggle("expanded");
    }
  });

  // Prevent drag event when clicking edit button
  const editBtn = card.querySelector(".card-edit-btn");
  editBtn.addEventListener("mousedown", e => e.stopPropagation());
  editBtn.addEventListener("click", e => e.stopPropagation());

  return card;
}

// DRAG AND DROP SETUP
function setupDragAndDrop() {
  const cards = document.querySelectorAll(".task-card");
  const columns = document.querySelectorAll(".board-column");

  cards.forEach(card => {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
  });

  columns.forEach(col => {
    col.addEventListener("dragover", dragOver);
    col.addEventListener("dragenter", dragEnter);
    col.addEventListener("dragleave", dragLeave);
    col.addEventListener("drop", dragDrop);
  });
}

let draggedCard = null;

function dragStart(e) {
  if (!isAdmin) {
    e.preventDefault();
    return;
  }
  draggedCard = this;
  this.classList.add("dragging");
  e.dataTransfer.effectAllowed = "move";
  e.dataTransfer.setData("text/plain", this.id);
}

function dragEnd() {
  draggedCard = null;
  this.classList.remove("dragging");
  
  const columns = document.querySelectorAll(".board-column");
  columns.forEach(col => col.classList.remove("drag-over"));
}

function dragOver(e) {
  e.preventDefault();
}

function dragEnter(e) {
  e.preventDefault();
  this.classList.add("drag-over");
}

function dragLeave() {
  this.classList.remove("drag-over");
}

function dragDrop(e) {
  e.preventDefault();
  this.classList.remove("drag-over");
  if (!isAdmin) return;

  const taskId = e.dataTransfer.getData("text/plain");
  const task = tasks.find(t => t.id === taskId);
  
  if (!task) return;

  const newInitiativeId = this.dataset.initiative;
  if (!newInitiativeId) return;

  if (task.initiativeId !== newInitiativeId) {
    if (newInitiativeId === "Finalizado") {
      // Move to implemented
      if (task.initiativeId !== "Finalizado") {
        task.originalInitiativeId = task.initiativeId;
      }
      task.initiativeId = "Finalizado";
      task.status = "Hecho";
      task.progress = 100;
    } else {
      // Move to an active initiative
      task.initiativeId = newInitiativeId;
      task.originalInitiativeId = newInitiativeId;
      
      // If was completed, set it back to En Progreso
      if (task.status === "Hecho" || task.progress === 100) {
        task.status = "En progreso";
        task.progress = 50;
      }
    }

    saveData();
    renderInitiativeFilters();
    renderBoard();
    calculateKPIs();
  }
}

// MODAL CONTROLLERS
window.openEditModal = function(taskId) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return;

  document.getElementById("modal-title-text").textContent = "Editar Requerimiento";
  document.getElementById("modal-task-id").value = task.id;
  document.getElementById("modal-task-rf").value = task.rf;
  document.getElementById("modal-task-title").value = task.title;
  document.getElementById("modal-task-priority").value = task.priority;
  document.getElementById("modal-task-status").value = task.status;
  document.getElementById("modal-task-progress").value = task.progress;
  document.getElementById("modal-task-initiative").value = task.initiativeId;
  document.getElementById("modal-task-functional-desc").value = task.functionalDesc || "";

  // Show delete button
  document.getElementById("btn-delete-task").style.display = "block";

  const modal = document.getElementById("task-modal");
  modal.classList.add("open");
};

window.openNewTaskModal = function() {
  document.getElementById("modal-title-text").textContent = "Nuevo Requerimiento";
  document.getElementById("modal-task-id").value = "";
  document.getElementById("modal-task-rf").value = "";
  document.getElementById("modal-task-title").value = "";
  document.getElementById("modal-task-priority").value = "Alta";
  document.getElementById("modal-task-status").value = "Pendiente";
  document.getElementById("modal-task-progress").value = "0";
  
  // Default to the first active initiative
  const activeInit = initiatives.find(i => i.id !== "Finalizado") || initiatives[0];
  document.getElementById("modal-task-initiative").value = activeInit ? activeInit.id : "";
  document.getElementById("modal-task-functional-desc").value = "";

  // Hide delete button on new tasks
  document.getElementById("btn-delete-task").style.display = "none";

  const modal = document.getElementById("task-modal");
  modal.classList.add("open");
};

window.closeTaskModal = function() {
  const modal = document.getElementById("task-modal");
  modal.classList.remove("open");
};

// Auto update progress field when status dropdown in modal is clicked
window.handleModalStatusChange = function(status) {
  const progressInput = document.getElementById("modal-task-progress");
  if (status === "Hecho") {
    progressInput.value = 100;
  } else if (status === "Pendiente") {
    progressInput.value = 0;
  } else if (status === "En progreso" && (progressInput.value === "0" || progressInput.value === "100")) {
    progressInput.value = 50;
  }
};

// SAVE OR CREATE TASK
window.saveTask = function(e) {
  e.preventDefault();
  
  const id = document.getElementById("modal-task-id").value;
  const rf = document.getElementById("modal-task-rf").value.trim();
  const title = document.getElementById("modal-task-title").value.trim();
  const priority = document.getElementById("modal-task-priority").value;
  const status = document.getElementById("modal-task-status").value;
  let progress = Number(document.getElementById("modal-task-progress").value);
  const initiativeId = document.getElementById("modal-task-initiative").value;
  const functionalDesc = document.getElementById("modal-task-functional-desc").value.trim();

  // Progress boundaries
  if (progress < 0) progress = 0;
  if (progress > 100) progress = 100;

  let finalInitiativeId = initiativeId;
  let finalStatus = status;
  let finalProgress = progress;

  if (initiativeId === "Finalizado") {
    finalStatus = "Hecho";
    finalProgress = 100;
  } else if (status === "Hecho") {
    finalProgress = 100;
  } else if (status === "Pendiente") {
    finalProgress = 0;
  }

  if (id) {
    // Edit existing task
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.rf = rf;
      task.title = title;
      task.priority = priority;
      task.status = finalStatus;
      task.progress = finalProgress;
      
      // If moving to implemented, preserve original initiative as originalInitiativeId
      if (finalInitiativeId === "Finalizado") {
        if (task.initiativeId !== "Finalizado") {
          task.originalInitiativeId = task.initiativeId;
        }
      } else {
        task.originalInitiativeId = finalInitiativeId;
      }
      
      task.initiativeId = finalInitiativeId;
      task.functionalDesc = functionalDesc;
    }
  } else {
    // Create new task
    const newTask = {
      id: "task-" + Date.now(),
      rf: rf,
      title: title,
      initiativeId: finalInitiativeId,
      originalInitiativeId: finalInitiativeId === "Finalizado" ? "10889" : finalInitiativeId,
      priority: priority,
      status: finalStatus,
      progress: finalProgress,
      functionalDesc: functionalDesc
    };
    tasks.push(newTask);
  }

  saveData();
  closeTaskModal();
  renderInitiativeFilters();
  renderBoard();
  calculateKPIs();
};

// DELETE TASK CLICK
window.deleteTaskClick = function() {
  const id = document.getElementById("modal-task-id").value;
  if (!id) return;

  if (confirm("¿Está seguro de que desea eliminar este requerimiento?")) {
    tasks = tasks.filter(t => t.id !== id);
    saveData();
    closeTaskModal();
    renderInitiativeFilters();
    renderBoard();
    calculateKPIs();
  }
};

// Close modal when clicking outside content
window.onclick = function(event) {
  const taskModal = document.getElementById("task-modal");
  const initModal = document.getElementById("initiative-modal");
  
  if (event.target === taskModal) {
    closeTaskModal();
  } else if (event.target === initModal) {
    closeInitiativeModal();
  }
};

// INITIATIVE/CONTAINER MANAGEMENT FUNCTIONS

window.openInitiativeModal = function() {
  renderInitiativeList();
  const modal = document.getElementById("initiative-modal");
  modal.classList.add("open");
};

window.closeInitiativeModal = function() {
  const modal = document.getElementById("initiative-modal");
  modal.classList.remove("open");
};

window.renderInitiativeList = function() {
  const container = document.getElementById("initiative-list-container");
  container.innerHTML = "";

  // Filter out "Finalizado" from manual edits as it is a system container
  const userInitiatives = initiatives.filter(i => i.id !== "Finalizado");

  if (userInitiatives.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:1.5rem; color:var(--text-muted); font-size:0.9rem;">No hay contenedores activos.</div>`;
    return;
  }

  userInitiatives.forEach(init => {
    const row = document.createElement("div");
    row.style.display = "flex";
    row.style.gap = "0.75rem";
    row.style.alignItems = "center";
    row.style.padding = "0.5rem";
    row.style.borderBottom = "1px solid var(--border-color)";
    row.style.flexWrap = "wrap";

    row.innerHTML = `
      <span class="swimlane-badge" style="width: 80px; text-align: center; flex-shrink: 0; background-color: var(--brand-yellow); color: var(--brand-black);">${init.id}</span>
      <input type="text" value="${init.name}" id="init-name-${init.id}" style="flex: 2; min-width: 150px; font-size: 0.85rem; padding: 0.4rem 0.6rem; border: 1px solid var(--border-color); border-radius: 4px; background: #f8fafc;" placeholder="Nombre">
      <input type="text" value="${init.cell}" id="init-cell-${init.id}" style="flex: 1.5; min-width: 120px; font-size: 0.85rem; padding: 0.4rem 0.6rem; border: 1px solid var(--border-color); border-radius: 4px; background: #f8fafc;" placeholder="Célula">
      <div style="display: flex; gap: 0.4rem; flex-shrink: 0;">
        <button onclick="updateInitiativeClick('${init.id}')" class="btn btn-primary" style="padding: 0.4rem 0.6rem; font-size: 0.8rem;" title="Guardar cambios">
          <i class="fa-solid fa-check"></i>
        </button>
        <button onclick="deleteInitiativeClick('${init.id}')" class="btn btn-danger" style="padding: 0.4rem 0.6rem; font-size: 0.8rem;" title="Eliminar contenedor">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;

    container.appendChild(row);
  });
};

window.createInitiative = function(e) {
  e.preventDefault();
  
  const id = document.getElementById("new-init-id").value.trim();
  const name = document.getElementById("new-init-name").value.trim();
  const cell = document.getElementById("new-init-cell").value.trim();

  if (!id || !name || !cell) return;

  // Check unique key
  if (initiatives.some(init => init.id.toLowerCase() === id.toLowerCase())) {
    alert("Ya existe un contenedor con este ID / Código.");
    return;
  }

  // Insert before the special "Finalizado" container
  const newInit = { id, name, cell };
  initiatives.splice(initiatives.length - 1, 0, newInit);
  
  // Clear inputs
  document.getElementById("new-init-id").value = "";
  document.getElementById("new-init-name").value = "";
  document.getElementById("new-init-cell").value = "";

  saveData();
  populateInitiativeOptions();
  renderInitiativeFilters();
  renderInitiativeList();
  renderBoard();
  calculateKPIs();
};

window.updateInitiativeClick = function(id) {
  const name = document.getElementById(`init-name-${id}`).value.trim();
  const cell = document.getElementById(`init-cell-${id}`).value.trim();

  if (!name || !cell) {
    alert("El nombre y la célula responsable son obligatorios.");
    return;
  }

  const init = initiatives.find(i => i.id === id);
  if (init) {
    init.name = name;
    init.cell = cell;
    
    saveData();
    populateInitiativeOptions();
    renderInitiativeFilters();
    renderBoard();
    alert("Cambios guardados correctamente.");
  }
};

window.deleteInitiativeClick = function(id) {
  const init = initiatives.find(i => i.id === id);
  if (!init) return;

  // Find tasks linked to this active container OR completed tasks whose original initiative was this one
  const linkedTasks = tasks.filter(t => t.initiativeId === id || (t.initiativeId === "Finalizado" && t.originalInitiativeId === id));
  let confirmMessage = `¿Está seguro de que desea eliminar el contenedor "${init.name}"?`;
  
  if (linkedTasks.length > 0) {
    confirmMessage += `\n\nATENCIÓN: Hay ${linkedTasks.length} requerimientos asociados a este contenedor. Al eliminarlo, estos requerimientos también serán eliminados permanentemente (tanto activos como Finalizados). ¿Desea proceder?`;
  }

  if (confirm(confirmMessage)) {
    // Filter out tasks
    tasks = tasks.filter(t => t.initiativeId !== id && !(t.initiativeId === "Finalizado" && t.originalInitiativeId === id));
    // Filter out initiative
    initiatives = initiatives.filter(i => i.id !== id);

    saveData();
    populateInitiativeOptions();
    renderInitiativeFilters();
    renderInitiativeList();
    renderBoard();
    calculateKPIs();
  }
};

// ==========================================
// MÓDULOS DE IMPRESIÓN, EXPORTACIÓN E IMPORTACIÓN
// ==========================================

window.printRequirementsReport = function() {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Por favor habilite las ventanas emergentes (popups) para poder abrir el reporte.");
    return;
  }

  // Agrupar requerimientos por contenedor original de iniciativa
  const groups = {};
  initiatives.forEach(init => {
    if (init.id !== "Finalizado") {
      groups[init.id] = {
        name: init.name,
        cell: init.cell,
        tasks: []
      };
    }
  });

  tasks.forEach(task => {
    let origId = task.originalInitiativeId || task.initiativeId;
    if (task.subGroup === "Requerimientos") {
      origId = "Requerimientos";
    }
    if (!groups[origId]) {
      const initInfo = initiatives.find(i => i.id === origId) || { name: origId, cell: "General" };
      groups[origId] = {
        name: initInfo.name,
        cell: initInfo.cell,
        tasks: []
      };
    }
    groups[origId].tasks.push(task);
  });

  let html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Reporte de Requerimientos Funcionales - Trustonic Fase II</title>
      <style>
        body {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          color: #1e293b;
          line-height: 1.5;
          padding: 2.5rem;
          background: #ffffff;
        }
        .header {
          border-bottom: 3px solid #E03021; /* Rojo Alkomprar */
          padding-bottom: 1.5rem;
          margin-bottom: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }
        .header h1 {
          font-size: 2rem;
          margin: 0;
          font-weight: 800;
          color: #1e1b4b; /* Indigo Oscuro */
        }
        .header .subtitle {
          font-size: 0.95rem;
          color: #64748b;
          margin-top: 0.25rem;
        }
        .meta-info {
          text-align: right;
          font-size: 0.85rem;
          color: #64748b;
        }
        .initiative-section {
          margin-bottom: 2.5rem;
          page-break-inside: avoid;
        }
        .initiative-title {
          background-color: #f8fafc;
          border-left: 5px solid #4F4192; /* Morado Alkomprar */
          padding: 0.6rem 1rem;
          font-size: 1.15rem;
          font-weight: 800;
          color: #1e1b4b;
          margin-bottom: 0.75rem;
          border-top-right-radius: 4px;
          border-bottom-right-radius: 4px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .initiative-responsible {
          font-size: 0.75rem;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 1.5rem;
          font-size: 0.85rem;
        }
        th, td {
          border: 1px solid #e2e8f0;
          padding: 0.65rem 0.85rem;
          text-align: left;
          vertical-align: top;
        }
        th {
          background-color: #f1f5f9;
          font-weight: 700;
          color: #334155;
          text-transform: uppercase;
          font-size: 0.72rem;
          letter-spacing: 0.05em;
        }
        .rf-code {
          font-weight: 700;
          white-space: nowrap;
          color: #4F4192;
        }
        .badge {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 700;
          padding: 0.15rem 0.35rem;
          border-radius: 4px;
          text-transform: uppercase;
          text-align: center;
        }
        .badge-pendiente { background-color: #fef3c7; color: #d97706; }
        .badge-progreso { background-color: #dbeafe; color: #2563eb; }
        .badge-hecho { background-color: #d1fae5; color: #059669; }
        .badge-critica { background-color: #fee2e2; color: #dc2626; border: 1px solid rgba(220, 38, 38, 0.1); }
        .badge-alta { background-color: #ffedd5; color: #ea580c; }
        .badge-media { background-color: #f0fdf4; color: #16a34a; }
        .badge-baja { background-color: #f1f5f9; color: #475569; }
        .desc-text {
          color: #475569;
          line-height: 1.45;
          white-space: pre-line;
        }
        @media print {
          body {
            padding: 0;
            font-size: 10pt;
          }
          .header {
            margin-bottom: 1.5rem;
          }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <div>
          <h1>Reporte de Requerimientos Funcionales</h1>
          <div class="subtitle">Proyecto Trustonic - Fase II (Alineación Alkomprar)</div>
        </div>
        <div class="meta-info">
          <div>Fecha de Generación: ${new Date().toLocaleDateString('es-CO')}</div>
          <div>Tablero de Consulta</div>
        </div>
      </div>
  `;

  const sortedGroupKeys = Object.keys(groups).sort((a, b) => {
    if (a === "Requerimientos") return -1;
    if (b === "Requerimientos") return 1;
    return a.localeCompare(b);
  });

  sortedGroupKeys.forEach(key => {
    const group = groups[key];
    if (group.tasks.length === 0) return;

    const sortedTasks = [...group.tasks].sort((a, b) => {
      const numA = parseFloat(a.rf.replace(/[^\d.]/g, "")) || 0;
      const numB = parseFloat(b.rf.replace(/[^\d.]/g, "")) || 0;
      return numA - numB;
    });

    html += `
      <div class="initiative-section">
        <div class="initiative-title">
          <span>${group.name} (${key})</span>
          <span class="initiative-responsible">${group.cell}</span>
        </div>
        <table>
          <thead>
            <tr>
              <th style="width: 10%;">ID RF</th>
              <th style="width: 25%;">Requerimiento</th>
              <th style="width: 12%;">Prioridad</th>
              <th style="width: 12%;">Estado</th>
              <th style="width: 8%;">Progreso</th>
              <th style="width: 33%;">Descripción Funcional</th>
            </tr>
          </thead>
          <tbody>
    `;

    sortedTasks.forEach(task => {
      let stateLabel = task.initiativeId === "Finalizado" ? "Hecho" : task.status;
      let stateClass = task.initiativeId === "Finalizado" ? "hecho" : (task.status === "En progreso" ? "progreso" : "pendiente");
      let progressVal = task.initiativeId === "Finalizado" ? 100 : (task.progress || 0);
      let prioClass = (task.priority || "Alta").toLowerCase().replace("í", "i");

      html += `
        <tr>
          <td class="rf-code">${task.rf}</td>
          <td style="font-weight: 600;">${task.title}</td>
          <td><span class="badge badge-${prioClass}">${task.priority}</span></td>
          <td><span class="badge badge-${stateClass}">${stateLabel}</span></td>
          <td style="text-align: right; font-weight: 700;">${progressVal}%</td>
          <td class="desc-text">${task.functionalDesc || '<em>Sin descripción.</em>'}</td>
        </tr>
      `;
    });

    html += `
          </tbody>
        </table>
      </div>
    `;
  });

  html += `
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  // Wait for load to print
  printWindow.onload = function() {
    printWindow.focus();
    printWindow.print();
  };
  setTimeout(() => {
    printWindow.focus();
    printWindow.print();
  }, 400);
};

window.exportData = function() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
    initiatives: initiatives,
    tasks: tasks
  }, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `backup_trustonic_fase2_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

window.triggerImport = function() {
  document.getElementById("import-file-input").click();
};

window.importData = function(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    try {
      const data = JSON.parse(event.target.result);
      if (data.initiatives && data.tasks) {
        if (confirm("¿Está seguro de que desea importar estos datos? Reemplazará todo el estado del tablero actual.")) {
          initiatives = data.initiatives;
          tasks = data.tasks;
          saveData();
          alert("Datos importados con éxito. La página se recargará.");
          window.location.reload();
        }
      } else {
        alert("El archivo JSON no tiene un formato válido (debe contener initiatives y tasks).");
      }
    } catch(err) {
      alert("Error al leer el archivo JSON: " + err.message);
    }
  };
  reader.readAsText(file);
};

