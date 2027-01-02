import type { LocalizedContent } from './types';

export const LOCALES_ES_DE: Record<'es-mx' | 'es' | 'de' | 'fr', LocalizedContent> = {
	'es-mx': {
		slug: 'es-mx',
		ctaDownload: 'Descargar en Google Play',
		ctaPlaySearchHint: 'Busca "Clock-It" (Repeat Alarm Clock: Clock-It) en Google Play.',
		ctaAlarmyLink: 'Ver comparativa: Clock-It vs Alarmy',
		ctaCalculatorLink: 'Abrir calculadora de intervalos',
		ctaBackToLanding: 'Volver a Clock-It (México)',
		updatedLabel: 'Actualizado el 2 ene 2027',
		bylinePrefix: 'Por',
		bylineRole: 'desarrollador Android y creador de Clock-It',
		breadcrumbHome: 'Inicio',
		faqHeading: 'Preguntas frecuentes',
		landing: {
			metaTitle: 'Clock-It: Alarma repetitiva gratis cada 5 minutos para Android (México)',
			metaDescription:
				'Configura una hora de inicio, una de fin y un intervalo en segundos. Clock-It programa varias alarmas seguidas en tu celular Android con misiones para despertar.',
			ogTitle: 'Clock-It: Una configuración, todas las alarmas en medio',
			ogImageAlt: 'Vista previa de Clock-It, despertador de intervalos repetitivos en Android',
			badge: 'Clock-It · Android (México y LATAM)',
			h1: 'Una configuración. Todas las alarmas en medio.',
			subtitle:
				'Elige hora de inicio, hora de fin e intervalo (cada 1, 2, 5, 10, 15 o 30 minutos). Clock-It programa toda la serie en segundos bajo un solo interruptor para que no pongas 20 alarmas a mano en tu celular.',
			directAnswerLabel: 'Resumen rápido',
			directAnswer:
				'Si siempre pones 10 o 20 alarmas seguidas en tu celular Android y aun así las apagas dormido, Clock-It (en Google Play como Repeat Alarm Clock: Clock-It) genera toda la ventana de alarmas desde una sola pantalla. Las series repetitivas básicas son gratis y puedes sumar volumen alto forzado, tonos aleatorios y misiones de matemáticas, agitar el celular, Item Hunt o lagartijas.',
			trustBullets: [
				'Series repetitivas gratis',
				'Un solo interruptor por horario',
				'Misiones para despertar',
				'Busca "Clock-It" en Google Play'
			],
			stepsHeading: 'Cómo programar varias alarmas en 5 segundos',
			stepsIntro:
				'En lugar de llenar el reloj de tu celular con 15 tarjetas separadas, define un bloque completo una sola vez.',
			steps: [
				{
					label: 'Paso 1',
					title: 'Elige inicio, fin e intervalo',
					desc: 'Por ejemplo, de 6:00 AM a 6:45 AM cada 5 minutos, con sonido aleatorio, etiqueta y misión opcional.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Pantalla de configuración de Clock-It con hora de inicio, fin e intervalo'
				},
				{
					label: 'Paso 2',
					title: 'Revisa cada hora programada',
					desc: 'Clock-It te muestra la lista exacta de cada timbre antes de guardar para evitar sorpresas.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Lista de confirmación de horarios programados en Clock-It'
				},
				{
					label: 'Paso 3',
					title: 'Alarma fuerte a pantalla completa',
					desc: 'Suena en modo claro u oscuro con volumen alto opcional hasta que realmente despiertes.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Pantalla de alarma sonando en modo oscuro en Clock-It'
				}
			],
			missionsHeading: 'Cuatro misiones para no apagar la alarma dormido',
			missionsIntro:
				'Combina intervalos cortos de 2 o 5 minutos con retos activos para cortar el modo piloto automático en la mañana.',
			missions: [
				{ name: 'Matemáticas', detail: 'Resuelve operaciones rápidas antes de silenciar la alarma.' },
				{ name: 'Agitar celular', detail: 'Agita el teléfono con firmeza para apagar el sonido.' },
				{ name: 'Item Hunt', detail: 'Levántate y escanea un objeto real con la cámara.' },
				{ name: 'Lagartijas', detail: 'Repeticiones medidas con el sensor de proximidad.' }
			],
			routinesHeading: 'Usos diarios además de despertar',
			routines: [
				{
					title: 'Sueño pesado y TDAH',
					desc: 'Alarmas cada 1 a 5 minutos más misiones para no dejar silencio suficiente para volver a dormir.'
				},
				{
					title: 'Estudio y Pomodoro',
					desc: 'Bloques automáticos cada 25 minutos durante 3 horas sin desbloquear el celular.'
				},
				{
					title: 'Medicamentos y agua',
					desc: 'Recordatorios con alarma real cada 1, 2, 3 o 4 horas solo durante el día.'
				},
				{
					title: 'Vuelos y turnos tempranos',
					desc: 'Timbres cada 10 minutos durante la última hora antes de salir de casa.'
				}
			],
			batteryHeading: 'Consejo clave para que siempre suene en Samsung, Xiaomi y Motorola',
			batteryIntro:
				'En Android, el ahorro de batería agresivo puede retrasar cualquier despertador de terceros. Ajusta estos dos permisos al instalar:',
			batteryTips: [
				'Abre Información de la app, entra a Batería y elige Sin restricciones.',
				'Activa el permiso Alarmas y recordatorios y permite Alarmas dentro de No molestar.'
			],
			closingHeading: 'Configura una vez. Despierta a tiempo.',
			closingText:
				'Descarga Clock-It gratis en Android y controla todas tus alarmas repetitivas desde un solo interruptor.',
			faqs: [
				{
					q: 'Cómo poner una alarma cada 5 minutos en Android sin crearla una por una?',
					a: 'Abre Clock-It, elige hora de inicio (por ejemplo 6:00 AM), hora de fin (6:45 AM) e intervalo de 5 minutos. La app programa las 10 alarmas automáticamente bajo un solo botón.'
				},
				{
					q: 'Clock-It es gratis o exige suscripción mensual?',
					a: 'Las series básicas de alarmas repetitivas son gratis con anuncios. Clock-It Premium es opcional y ofrece plan mensual, anual o un pago único de por vida.'
				},
				{
					q: 'Suena la alarma si mi celular está en silencio o vibración?',
					a: 'Sí. Android separa el volumen de alarma del tono de llamadas. Además, Clock-It tiene volumen alto forzado opcional para que un botón presionado por accidente no silencie tu mañana.'
				},
				{
					q: 'Funciona como alternativa gratis a Alarmy en Android?',
					a: 'Sí. Si buscas intervalos repetitivos gratis, misiones de matemáticas, agitar, Item Hunt o lagartijas y una opción de pago único de por vida en vez de solo suscripción, Clock-It es una alternativa más ligera.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Alternativa gratis a Alarmy para Android en México (2027) | Clock-It',
			metaDescription:
				'Compara Clock-It y Alarmy en Android. Alarmas repetitivas gratis cada 1 a 60 minutos, misiones de matemáticas, agitar y lagartijas, y desbloqueo de por vida.',
			ogImageAlt: 'Comparativa entre Clock-It y Alarmy para Android en México',
			category: 'Comparativa · Android (México)',
			h1: 'Alternativa gratis a Alarmy para Android con intervalos y misiones',
			subtitle:
				'Buscas una app ligera para despertar sin pagar una suscripción mensual obligatoria? Compara cómo funciona Clock-It frente a Alarmy en tu celular Android.',
			directAnswerLabel: 'Respuesta directa',
			directAnswer:
				'Clock-It (en Google Play como Repeat Alarm Clock: Clock-It) es una alternativa ligera a Alarmy en Android. Genera secuencias de alarmas repetitivas gratis (por ejemplo de 6:00 AM a 6:45 AM cada 2 minutos), suma misiones opcionales de matemáticas, agitar el celular, Item Hunt y lagartijas, y ofrece un pago único de por vida en lugar de limitar Premium a suscripciones recurrentes.',
			tableHeading: 'Clock-It vs Alarmy en Android',
			tableIntro:
				'Comparativa directa de funciones de despertador, misiones, diseño y precio en 2027.',
			colFeature: 'Función',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Alarmas de respaldo repetitivas',
					clockIt: 'Genera toda la ventana (cada 1 a 60 minutos) desde una pantalla y con un solo interruptor.',
					competitor: 'Cada alarma de respaldo se crea y se apaga una por una.'
				},
				{
					feature: 'Misiones para despertar',
					clockIt: 'Matemáticas, agitar el celular, Item Hunt con cámara y lagartijas.',
					competitor: 'Matemáticas, código de barras, foto exacta, sentadillas, memoria y escritura.'
				},
				{
					feature: 'Modelo de precio',
					clockIt: 'Series repetitivas básicas gratis con anuncios. Premium opcional mensual, anual o pago único de por vida.',
					competitor: 'Versión gratis con anuncios. Alarmy Pro usa suscripciones recurrentes.'
				},
				{
					feature: 'Volumen y tonos',
					clockIt: 'Volumen alto forzado opcional, tonos aleatorios y etiquetas personalizadas.',
					competitor: 'Tonos fuertes, verificación de despertar y funciones según nivel Pro.'
				},
				{
					feature: 'Interfaz',
					clockIt: 'Material 3 claro y oscuro sin noticias ni menús pesados de seguimiento de sueño.',
					competitor: 'Panel cargado con análisis de sueño, noticias matutinas y rutinas.'
				},
				{
					feature: 'Plataforma',
					clockIt: 'Solo Android.',
					competitor: 'Android y iOS.'
				}
			],
			whenAlarmyHeading: 'Cuándo conviene seguir usando Alarmy',
			whenAlarmyIntro:
				'Clock-It se enfoca en intervalos rápidos y cuatro misiones claras. Quédate con Alarmy si necesitas:',
			whenAlarmyPoints: [
				'Escaneo fijo de código de barras o QR para apagar la alarma.',
				'Seguimiento nocturno de sueño integrado en el mismo despertador.',
				'Soporte para iPhone (iOS), ya que Clock-It funciona solo en Android.'
			],
			faqs: [
				{
					q: 'Cuál es la mejor alternativa gratis a Alarmy en Android en 2027?',
					a: 'Para sueño pesado en Android, Clock-It combina ventanas de alarmas repetitivas gratis con misiones opcionales y un pago único de por vida si decides quitar anuncios y abrir extras.'
				},
				{
					q: 'Si despierto antes, tengo que apagar 15 alarmas una por una?',
					a: 'No. Toda tu secuencia matutina vive en una sola tarjeta con un único interruptor en la pantalla principal.'
				},
				{
					q: 'Cómo encuentro Clock-It en Google Play?',
					a: 'Abre Google Play y busca "Clock-It" o "Repeat Alarm Clock: Clock-It" de Monish Sharma.'
				}
			]
		}
	},

	es: {
		slug: 'es',
		ctaDownload: 'Descargar en Google Play',
		ctaPlaySearchHint: 'Busca "Clock-It" (Repeat Alarm Clock: Clock-It) en Google Play.',
		ctaAlarmyLink: 'Ver comparativa: Clock-It vs Alarmy',
		ctaCalculatorLink: 'Abrir calculadora de intervalos',
		ctaBackToLanding: 'Volver a Clock-It (España)',
		updatedLabel: 'Actualizado el 2 ene 2027',
		bylinePrefix: 'Por',
		bylineRole: 'desarrollador Android y creador de Clock-It',
		breadcrumbHome: 'Inicio',
		faqHeading: 'Preguntas frecuentes',
		landing: {
			metaTitle: 'Clock-It: Alarma repetitiva gratis cada 5 minutos para Android (España)',
			metaDescription:
				'Define hora de inicio, hora de fin e intervalo y programa todas las alarmas en tu móvil Android de una sola vez, con misiones opcionales para despertar.',
			ogTitle: 'Clock-It: Un solo ajuste, todas las alarmas entre medias',
			ogImageAlt: 'Vista previa de Clock-It, despertador de intervalos repetitivos en Android',
			badge: 'Clock-It · Android (España y Europa)',
			h1: 'Un solo ajuste. Todas las alarmas entre medias.',
			subtitle:
				'Indica hora de inicio, hora de fin e intervalo (1, 2, 5, 10, 15 o 30 minutos). Clock-It crea toda la secuencia en segundos bajo un único interruptor sin llenar tu móvil de alarmas sueltas.',
			directAnswerLabel: 'Respuesta rápida',
			directAnswer:
				'Clock-It (en Google Play como Repeat Alarm Clock: Clock-It) permite crear una secuencia completa de alarmas repetitivas en Android desde una sola pantalla. Las series básicas son gratuitas e incluyen opción de volumen alto forzado, tonos aleatorios y misiones de matemáticas, agitar el móvil, Item Hunt y flexiones.',
			trustBullets: [
				'Series repetitivas gratis',
				'Un único interruptor por bloque',
				'Cuatro misiones para despertar',
				'Busca "Clock-It" en Google Play'
			],
			stepsHeading: 'Cómo programar varias alarmas en 5 segundos',
			stepsIntro:
				'Sustituye 15 alarmas manuales por un solo bloque limpio que puedes activar o desactivar con un toque.',
			steps: [
				{
					label: 'Paso 1',
					title: 'Configura ventana e intervalo',
					desc: 'Elige inicio y fin (por ejemplo, de 7:00 a 7:45 cada 5 minutos), tono aleatorio, etiqueta y misión opcional.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Pantalla de configuración de Clock-It con inicio, fin e intervalo'
				},
				{
					label: 'Paso 2',
					title: 'Comprueba cada hora exacta',
					desc: 'Clock-It muestra el listado completo de toques antes de guardar la serie.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Lista de confirmación de horarios programados en Clock-It'
				},
				{
					label: 'Paso 3',
					title: 'Aviso a pantalla completa',
					desc: 'Suena en tema claro u oscuro con volumen alto opcional hasta que estés despierto.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Pantalla de alarma sonando en modo oscuro en Clock-It'
				}
			],
			missionsHeading: 'Cuatro misiones para evitar apagar la alarma dormido',
			missionsIntro:
				'Combina intervalos de 2 o 5 minutos con un reto activo para no volver a quedarte dormido.',
			missions: [
				{ name: 'Matemáticas', detail: 'Resuelve cuentas rápidas para detener el sonido.' },
				{ name: 'Agitar el móvil', detail: 'Sacude el teléfono para silenciar la alarma.' },
				{ name: 'Item Hunt', detail: 'Levántate y enfoca un objeto real con la cámara.' },
				{ name: 'Flexiones', detail: 'Repeticiones contadas con el sensor de proximidad.' }
			],
			routinesHeading: 'Más allá del despertador de la mañana',
			routines: [
				{
					title: 'Sueño profundo y TDAH',
					desc: 'Intervalos de 1 a 5 minutos más misiones para cerrar cualquier pausa silenciosa.'
				},
				{
					title: 'Estudio y técnica Pomodoro',
					desc: 'Avisos automáticos cada 25 minutos durante 3 horas sin tocar el móvil.'
				},
				{
					title: 'Medicación e hidratación',
					desc: 'Alarmas diurnas cada 1, 2, 3 o 4 horas que se detienen antes de dormir.'
				},
				{
					title: 'Vuelos y turnos tempranos',
					desc: 'Avisos cada 10 minutos en la hora previa a salir de casa.'
				}
			],
			batteryHeading: 'Ajuste esencial para Samsung, Xiaomi, OnePlus y Pixel',
			batteryIntro:
				'Para que ningún gestor de batería retrase una alarma nocturna en Android, revisa estos dos puntos:',
			batteryTips: [
				'En Información de la aplicación, abre Batería y selecciona Sin restricciones.',
				'Activa Alarmas y recordatorios y permite Alarmas dentro de No molestar.'
			],
			closingHeading: 'Configura una vez. Despierta a tiempo.',
			closingText:
				'Descarga Clock-It gratis en Android y controla tus intervalos repetitivos desde un solo interruptor.',
			faqs: [
				{
					q: 'Cómo poner alarmas cada 5 o 10 minutos en Android sin crearlas a mano?',
					a: 'En Clock-It introduces hora de inicio, hora de fin e intervalo una sola vez. La aplicación genera todas las alarmas de ese tramo bajo un único interruptor.'
				},
				{
					q: 'Es gratuita Clock-It o requiere suscripción?',
					a: 'Las series básicas de alarmas repetitivas son gratuitas con anuncios. Clock-It Premium es opcional y permite elegir plan mensual, anual o pago único de por vida.'
				},
				{
					q: 'Suena la alarma con el móvil en silencio?',
					a: 'Sí. Android gestiona el volumen de alarma por separado, y Clock-It incluye volumen alto forzado opcional para evitar sustos si bajaste el volumen sin querer.'
				},
				{
					q: 'Es una buena alternativa gratuita a Alarmy en Android?',
					a: 'Sí. Combina intervalos repetitivos gratuitos con misiones de matemáticas, agitar, Item Hunt y flexiones en una interfaz Material 3 ligera y con opción de pago único.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Alternativa gratuita a Alarmy para Android (2027) | Clock-It',
			metaDescription:
				'Compara Clock-It y Alarmy en Android: alarmas repetitivas gratis, misiones de matemáticas, agitar y flexiones, y licencia opcional de por vida.',
			ogImageAlt: 'Comparativa de Clock-It frente a Alarmy en Android',
			category: 'Comparativa · Android (España)',
			h1: 'Alternativa gratuita a Alarmy para Android con intervalos y misiones',
			subtitle:
				'Quieres un despertador ligero con misiones y alarmas de respaldo sin quedar atado a una suscripción mensual? Compara Clock-It y Alarmy punto por punto.',
			directAnswerLabel: 'Respuesta directa',
			directAnswer:
				'Clock-It (en Google Play como Repeat Alarm Clock: Clock-It) es una alternativa ligera a Alarmy en Android. Permite crear ventanas de alarmas repetitivas gratis (por ejemplo de 7:00 a 7:45 cada 2 minutos), añade misiones opcionales de matemáticas, agitar el móvil, Item Hunt y flexiones, y ofrece un pago único de por vida en lugar de suscripciones obligatorias.',
			tableHeading: 'Clock-It vs Alarmy en Android',
			tableIntro:
				'Diferencias reales en alarmas de respaldo, misiones, diseño y modelo de pago.',
			colFeature: 'Característica',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Alarmas de respaldo repetitivas',
					clockIt: 'Una pantalla y un interruptor generan toda la ventana cada 1 a 60 minutos.',
					competitor: 'Cada alarma adicional se añade y se desactiva por separado.'
				},
				{
					feature: 'Misiones para apagar',
					clockIt: 'Matemáticas, agitar el móvil, Item Hunt con cámara y flexiones.',
					competitor: 'Matemáticas, código de barras, foto fija, sentadillas, memoria y tecleo.'
				},
				{
					feature: 'Precio y suscripción',
					clockIt: 'Series básicas gratis con anuncios. Premium opcional mensual, anual o pago único de por vida.',
					competitor: 'Gratis con anuncios. Alarmy Pro funciona mediante suscripción recurrente.'
				},
				{
					feature: 'Volumen y sonido',
					clockIt: 'Volumen alto forzado opcional, tonos aleatorios y mensajes personalizados.',
					competitor: 'Tonos potentes, comprobación de despertar y funciones según plan.'
				},
				{
					feature: 'Diseño y peso',
					clockIt: 'Material 3 claro y oscuro sin noticias ni seguimiento de sueño.',
					competitor: 'Aplicación más densa con registro de sueño y noticias.'
				},
				{
					feature: 'Plataforma',
					clockIt: 'Solo Android.',
					competitor: 'Android e iOS.'
				}
			],
			whenAlarmyHeading: 'Cuándo sigue siendo mejor Alarmy',
			whenAlarmyIntro:
				'Clock-It prioriza rapidez e intervalos. Quédate con Alarmy si dependes de:',
			whenAlarmyPoints: [
				'Escaneo de códigos de barras o QR fijos para detener la alarma.',
				'Seguimiento nocturno del sueño integrado en la misma app.',
				'Compatibilidad con iPhone (iOS), ya que Clock-It es exclusivo de Android.'
			],
			faqs: [
				{
					q: 'Por qué cambiar de Alarmy a Clock-It en Android?',
					a: 'Porque Clock-It genera 10 o 20 alarmas de respaldo en segundos bajo un único interruptor, elimina menús de noticias y permite un pago único de por vida en vez de solo suscripción.'
				},
				{
					q: 'Puedo desactivar todas las alarmas de la mañana con un toque?',
					a: 'Sí. Toda la serie aparece en una sola tarjeta con un interruptor maestro.'
				},
				{
					q: 'Cómo buscar Clock-It en Google Play?',
					a: 'Busca "Clock-It" o "Repeat Alarm Clock: Clock-It" en Google Play.'
				}
			]
		}
	},

	de: {
		slug: 'de',
		ctaDownload: 'Bei Google Play laden',
		ctaPlaySearchHint: 'Suche bei Google Play nach "Clock-It" (Repeat Alarm Clock: Clock-It).',
		ctaAlarmyLink: 'Vergleich lesen: Clock-It vs Alarmy',
		ctaCalculatorLink: 'Intervall-Rechner öffnen',
		ctaBackToLanding: 'Zurück zu Clock-It (Deutsch)',
		updatedLabel: 'Aktualisiert am 2. Jan. 2027',
		bylinePrefix: 'Von',
		bylineRole: 'Android-Entwickler und Ersteller von Clock-It',
		breadcrumbHome: 'Startseite',
		faqHeading: 'Häufige Fragen',
		landing: {
			metaTitle: 'Clock-It: Kostenloser Intervall-Wecker für Android (alle 5 Minuten)',
			metaDescription:
				'Startzeit, Endzeit und Intervall einmal einstellen und alle Wecker automatisch planen. Ideal für Tiefschläfer und ADHS mit Mathe-, Schüttel- und Liegestütz-Aufgaben.',
			ogTitle: 'Clock-It: Einmal einstellen, jeder Wecker dazwischen',
			ogImageAlt: 'Vorschau von Clock-It, dem Intervall-Wecker für Android',
			badge: 'Clock-It · Android (DACH)',
			h1: 'Einmal einstellen. Jeder Wecker dazwischen.',
			subtitle:
				'Wähle Startzeit, Endzeit und Intervall (alle 1, 2, 5, 10, 15 oder 30 Minuten). Clock-It plant die gesamte Weckreihe in Sekunden hinter einem einzigen Schalter, ohne dass du 20 Wecker von Hand anlegst.',
			directAnswerLabel: 'Kurzantwort',
			directAnswer:
				'Clock-It (bei Google Play unter Repeat Alarm Clock: Clock-It) erstellt auf Android komplette Weckserien aus Startzeit, Endzeit und Intervall. Die Basis-Intervallwecker sind kostenlos. Optional kannst du maximale Lautstärke, zufällige Klingeltöne und Aufwach-Missionen (Mathe, Schütteln, Item Hunt per Kamera und Liegestütze) aktivieren.',
			trustBullets: [
				'Basis-Intervallwecker kostenlos',
				'Ein Schalter für die ganze Serie',
				'Vier Aufwach-Missionen',
				'Suche "Clock-It" bei Google Play'
			],
			stepsHeading: 'So planst du mehrere Wecker in 5 Sekunden',
			stepsIntro:
				'Statt 15 einzelne Einträge in der Standard-Uhr anzulegen, verwaltest du ein ganzes Zeitfenster in einer Karte.',
			steps: [
				{
					label: 'Schritt 1',
					title: 'Zeitfenster und Intervall wählen',
					desc: 'Zum Beispiel 06:00 bis 06:45 Uhr alle 5 Minuten, mit zufälligem Ton, Beschriftung und optionaler Mission.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Clock-It Einstellungsbildschirm mit Startzeit, Endzeit und Intervall'
				},
				{
					label: 'Schritt 2',
					title: 'Alle Weckzeiten prüfen',
					desc: 'Clock-It zeigt vor dem Speichern jede genaue Klingelzeit übersichtlich in einer Liste.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Bestätigungsliste aller geplanten Weckzeiten in Clock-It'
				},
				{
					label: 'Schritt 3',
					title: 'Lautes Vollbild-Klingeln',
					desc: 'Vollbild-Anzeige im hellen oder dunklen Design mit optionaler Zwangslautstärke bis du wach bist.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Vollbild-Weckanzeige im Dunkelmodus in Clock-It'
				}
			],
			missionsHeading: 'Vier Aufwach-Missionen gegen Verschlafen',
			missionsIntro:
				'Kombiniere enge 2- oder 5-Minuten-Intervalle mit einer aktiven Aufgabe, damit du den Wecker nicht im Halbschlaf wegwischst.',
			missions: [
				{ name: 'Mathe-Aufgaben', detail: 'Löse kurze Rechenaufgaben zum Ausschalten.' },
				{ name: 'Handy schütteln', detail: 'Schüttle das Smartphone kräftig, bis der Ton stoppt.' },
				{ name: 'Item Hunt', detail: 'Steh auf und scanne ein Alltagsgegenstand mit der Kamera.' },
				{ name: 'Liegestütze', detail: 'Wiederholungen per Näherungssensor zählen.' }
			],
			routinesHeading: 'Nicht nur für den Morgen',
			routines: [
				{
					title: 'Tiefschläfer und ADHS',
					desc: 'Wecker alle 1 bis 5 Minuten plus Missionen lassen keine stille Lücke zum Wiedereinschlafen.'
				},
				{
					title: 'Pomodoro und Lernen',
					desc: 'Automatische 25-Minuten-Blöcke über 3 Stunden ohne ständiges Timer-Neustarten.'
				},
				{
					title: 'Medikamente und Wasser',
					desc: 'Zuverlässige Tages-Wecker alle 1, 2, 3 oder 4 Stunden, die vor dem Schlafen stoppen.'
				},
				{
					title: 'Frühe Flüge und Schichtdienst',
					desc: 'Alle 10 Minuten in der letzten Stunde vor der Abfahrt erinnert werden.'
				}
			],
			batteryHeading: 'Wichtig für Samsung, Xiaomi, OnePlus und Pixel',
			batteryIntro:
				'Strenge Akku-Optimierungen können Drittanbieter-Wecker nachts verzögern. Prüfe nach der Installation diese zwei Einstellungen:',
			batteryTips: [
				'Öffne App-Info, tippe auf Akku und wähle Uneingeschränkt.',
				'Aktiviere Wecker und Erinnerungen und erlaube Wecker im Bitte-nicht-stören-Modus.'
			],
			closingHeading: 'Einmal einstellen. Pünktlich wach.',
			closingText:
				'Lade Clock-It kostenlos für Android herunter und steuere ganze Weckserien mit einem Schalter.',
			faqs: [
				{
					q: 'Wie stelle ich auf Android alle 5 Minuten einen Wecker ein, ohne jeden einzeln anzulegen?',
					a: 'Gib in Clock-It Startzeit (z. B. 06:00 Uhr), Endzeit (06:45 Uhr) und ein 5-Minuten-Intervall ein. Clock-It plant automatisch alle 10 Wecker hinter einem einzigen Schalter.'
				},
				{
					q: 'Ist Clock-It kostenlos oder brauche ich ein Abo?',
					a: 'Die Basis-Intervallwecker sind mit Werbung kostenlos nutzbar. Clock-It Premium ist optional und bietet neben Monats- und Jahresplan auch eine einmalige Lifetime-Freischaltung.'
				},
				{
					q: 'Klingelt der Wecker auch im Lautlos- oder Vibrationsmodus?',
					a: 'Ja. Android trennt die Weckerlautstärke vom Klingelton. Zusätzlich schützt die optionale Zwangslautstärke in Clock-It vor versehentlich heruntergedrehten Reglern.'
				},
				{
					q: 'Eignet sich Clock-It als kostenlose Alarmy-Alternative?',
					a: 'Ja. Wenn du kostenlose Wiederholungsintervalle, Mathe-, Schüttel-, Item-Hunt- und Liegestütz-Aufgaben sowie eine einmalige Lifetime-Option statt Abo-Zwang suchst, ist Clock-It deutlich schlanker.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Kostenlose Alarmy-Alternative für Android ohne Abo-Zwang (2027) | Clock-It',
			metaDescription:
				'Clock-It vs Alarmy auf Android: kostenlose Intervall-Wecker, Mathe-, Schüttel- und Liegestütz-Missionen sowie einmalige Lifetime-Option statt reinem Abo.',
			ogImageAlt: 'Vergleich von Clock-It und Alarmy für Android',
			category: 'Vergleich · Android (Deutsch)',
			h1: 'Kostenlose Alarmy-Alternative für Android mit Intervallen und Missionen',
			subtitle:
				'Du möchtest Aufwach-Missionen und automatische Backup-Wecker ohne monatliches Pflicht-Abo? Vergleiche Clock-It und Alarmy im direkten Überblick.',
			directAnswerLabel: 'Direkte Antwort',
			directAnswer:
				'Clock-It (bei Google Play unter Repeat Alarm Clock: Clock-It) ist eine schlanke Android-Alternative zu Alarmy. Intervall-Weckserien (z. B. 06:00 bis 06:45 Uhr alle 2 Minuten) sind kostenlos, optionale Missionen umfassen Mathe, Schütteln, Item Hunt und Liegestütze, und Clock-It Premium bietet eine einmalige Lifetime-Freischaltung statt reiner Abos.',
			tableHeading: 'Clock-It vs Alarmy auf Android',
			tableIntro:
				'Ein sachlicher Vergleich bei Backup-Weckern, Aufwach-Aufgaben, Oberfläche und Preismodell.',
			colFeature: 'Funktion',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Mehrere Backup-Wecker',
					clockIt: 'Ein Fenster und ein Schalter planen automatisch alle Wecker alle 1 bis 60 Minuten.',
					competitor: 'Jeder Backup-Wecker muss einzeln erstellt und deaktiviert werden.'
				},
				{
					feature: 'Aufwach-Missionen',
					clockIt: 'Mathe-Aufgaben, Handy schütteln, Item Hunt (Kamera) und Liegestütze.',
					competitor: 'Mathe, Barcode/QR, Foto-Abgleich, Kniebeugen, Tippen und Gedächtnis.'
				},
				{
					feature: 'Preismodell',
					clockIt: 'Basis-Intervallwecker kostenlos mit Werbung. Optional Monat, Jahr oder einmaliges Lifetime-Upgrade.',
					competitor: 'Basisversion mit Werbung. Alarmy Pro nutzt laufende Abonnements.'
				},
				{
					feature: 'Lautstärke und Töne',
					clockIt: 'Optionale Zwangslautstärke, zufällige Klingeltöne und eigene Texte.',
					competitor: 'Laute Töne, Aufwach-Check und Zusatzfunktionen je nach Abo.'
				},
				{
					feature: 'Oberfläche',
					clockIt: 'Aufgeräumtes Material 3 (hell und dunkel) ohne News-Feed oder Schlaftracking-Menüs.',
					competitor: 'Umfangreiche Oberfläche mit Schlafanalyse und Morgen-Nachrichten.'
				},
				{
					feature: 'Plattform',
					clockIt: 'Nur Android.',
					competitor: 'Android und iOS.'
				}
			],
			whenAlarmyHeading: 'Wann Alarmy weiterhin besser passt',
			whenAlarmyIntro:
				'Clock-It bleibt bewusst schlank. Bleibe bei Alarmy, wenn du Folgendes fest nutzt:',
			whenAlarmyPoints: [
				'Barcode- oder QR-Code-Scans zum Ausschalten im Bad.',
				'Eingebautes nächtliches Schlaftracking direkt im Wecker.',
				'iPhone-Unterstützung (iOS), da Clock-It nur für Android verfügbar ist.'
			],
			faqs: [
				{
					q: 'Was ist 2027 die beste kostenlose Alarmy-Alternative für Android?',
					a: 'Clock-It kombiniert kostenlose Intervall-Weckserien mit vier Aufwach-Missionen und einer einmaligen Lifetime-Option ohne Abo-Bindung.'
				},
				{
					q: 'Muss ich morgens alle Backup-Wecker einzeln ausschalten?',
					a: 'Nein. Ein einziger Schalter auf dem Startbildschirm schaltet die gesamte Serie aus.'
				},
				{
					q: 'Wie finde ich Clock-It bei Google Play?',
					a: 'Suche bei Google Play nach "Clock-It" oder "Repeat Alarm Clock: Clock-It".'
				}
			]
		}
	},

	fr: {
		slug: 'fr',
		ctaDownload: 'Télécharger sur Google Play',
		ctaPlaySearchHint: 'Recherchez "Clock-It" (Repeat Alarm Clock: Clock-It) sur Google Play.',
		ctaAlarmyLink: 'Voir le comparatif : Clock-It vs Alarmy',
		ctaCalculatorLink: 'Ouvrir le calculateur d\'intervalles',
		ctaBackToLanding: 'Retour à Clock-It (Français)',
		updatedLabel: 'Mis à jour le 2 janv. 2027',
		bylinePrefix: 'Par',
		bylineRole: 'développeur Android et créateur de Clock-It',
		breadcrumbHome: 'Accueil',
		faqHeading: 'Questions fréquentes',
		landing: {
			metaTitle: 'Clock-It : Réveil gratuit à intervalles répétitifs sur Android',
			metaDescription:
				'Choisissez une heure de début, une heure de fin et un intervalle pour programmer toutes vos alarmes Android en 5 secondes, avec missions de réveil en option.',
			ogTitle: 'Clock-It : Un réglage, toutes les alarmes entre les deux',
			ogImageAlt: 'Aperçu de Clock-It, réveil à intervalles répétitifs sur Android',
			badge: 'Clock-It · Android (France et Europe)',
			h1: 'Un seul réglage. Toutes les alarmes entre les deux.',
			subtitle:
				'Définissez une heure de début, une heure de fin et un intervalle (1, 2, 5, 10, 15 ou 30 minutes). Clock-It programme toute la série en quelques secondes derrière un seul interrupteur.',
			directAnswerLabel: 'Réponse directe',
			directAnswer:
				'Clock-It (sur Google Play sous le nom Repeat Alarm Clock: Clock-It) génère automatiquement une série d\'alarmes répétitives sur Android à partir d\'un seul écran. Les séries de base sont gratuites et peuvent être combinées avec un volume fort forcé, des sonneries aléatoires et quatre missions de réveil (maths, secouer le téléphone, Item Hunt caméra et pompes).',
			trustBullets: [
				'Séries répétitives gratuites',
				'Un seul interrupteur par plage',
				'Quatre missions de réveil',
				'Recherchez "Clock-It" sur Google Play'
			],
			stepsHeading: 'Programmer plusieurs alarmes en 5 secondes',
			stepsIntro:
				'Remplacez 15 alarmes créées à la main par une seule plage horaire facile à couper une fois debout.',
			steps: [
				{
					label: 'Étape 1',
					title: 'Choisissez plage et intervalle',
					desc: 'Par exemple de 06:30 à 07:15 toutes les 5 minutes, avec sonnerie aléatoire, libellé et mission facultative.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Écran de configuration Clock-It avec heure de début, fin et intervalle'
				},
				{
					label: 'Étape 2',
					title: 'Vérifiez chaque sonnerie',
					desc: 'Clock-It affiche la liste exacte de chaque heure programmée avant de valider.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Liste de confirmation des heures programmées dans Clock-It'
				},
				{
					label: 'Étape 3',
					title: 'Sonnerie plein écran',
					desc: 'Affichage clair ou sombre avec volume fort forcé en option jusqu\'à votre réveil complet.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Écran de sonnerie plein écran en mode sombre dans Clock-It'
				}
			],
			missionsHeading: 'Quatre missions pour ne plus couper le réveil en dormant',
			missionsIntro:
				'Associez des intervalles de 2 ou 5 minutes à une tâche active pour casser le réflexe d\'extinction.',
			missions: [
				{ name: 'Maths', detail: 'Résolvez quelques calculs rapides pour couper la sonnerie.' },
				{ name: 'Secouer', detail: 'Secouez fermement le téléphone avant le silence.' },
				{ name: 'Item Hunt', detail: 'Levez-vous et scannez un objet du quotidien avec la caméra.' },
				{ name: 'Pompes', detail: 'Répétitions comptées grâce au capteur de proximité.' }
			],
			routinesHeading: 'Utile du matin au soir',
			routines: [
				{
					title: 'Gros dormeurs et TDAH',
					desc: 'Des alarmes toutes les 1 à 5 minutes avec missions ne laissent aucun temps mort pour vous rendormir.'
				},
				{
					title: 'Pomodoro et révisions',
					desc: 'Sessions automatiques de 25 minutes sur 3 heures sans relancer un minuteur.'
				},
				{
					title: 'Médicaments et hydratation',
					desc: 'Rappels sonores toutes les 1, 2, 3 ou 4 heures uniquement en journée.'
				},
				{
					title: 'Vols matinaux et postes',
					desc: 'Un rappel toutes les 10 minutes pendant la dernière heure avant le départ.'
				}
			],
			batteryHeading: 'Réglage important pour Samsung, Xiaomi, OnePlus et Pixel',
			batteryIntro:
				'Pour éviter que la gestion de batterie Android ne retarde un réveil tiers la nuit, vérifiez ces deux points :',
			batteryTips: [
				'Ouvrez Infos appli, touchez Batterie et choisissez Non restreinte.',
				'Activez Alarmes et rappels et autorisez les alarmes dans Ne pas déranger.'
			],
			closingHeading: 'Réglez une fois. Levez-vous à l\'heure.',
			closingText:
				'Téléchargez Clock-It gratuitement sur Android et contrôlez toute votre série de réveils en un geste.',
			faqs: [
				{
					q: 'Comment mettre une alarme toutes les 5 minutes sur Android sans les créer une par une ?',
					a: 'Ouvrez Clock-It, choisissez une heure de début (ex. 06:30), une heure de fin (07:15) et un intervalle de 5 minutes. L\'application crée automatiquement les 10 alarmes sous un seul interrupteur.'
				},
				{
					q: 'Clock-It est-il gratuit ou faut-il un abonnement ?',
					a: 'Les séries d\'alarmes répétitives de base sont gratuites avec publicités. Clock-It Premium est optionnel et propose une formule mensuelle, annuelle ou un paiement unique à vie.'
				},
				{
					q: 'L\'alarme sonne-t-elle en mode silencieux ou vibreur ?',
					a: 'Oui. Android sépare le volume des alarmes de la sonnerie d\'appel, et Clock-It ajoute un volume fort forcé en option.'
				},
				{
					q: 'Est-ce une bonne alternative gratuite à Alarmy sur Android ?',
					a: 'Oui. Clock-It réunit des intervalles répétitifs gratuits, quatre missions de réveil et une option d\'achat unique à vie dans une interface Material 3 plus légère.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Alternative gratuite à Alarmy sur Android sans abonnement obligatoire (2027) | Clock-It',
			metaDescription:
				'Comparez Clock-It et Alarmy sur Android : intervalles répétitifs gratuits, missions maths, secouer et pompes, et déblocage unique à vie.',
			ogImageAlt: 'Comparatif Clock-It vs Alarmy sur Android',
			category: 'Comparatif · Android (Français)',
			h1: 'Alternative gratuite à Alarmy sur Android avec intervalles et missions',
			subtitle:
				'Vous cherchez un réveil Android plus léger avec missions et alarmes de secours sans abonnement mensuel obligatoire ? Comparez Clock-It et Alarmy.',
			directAnswerLabel: 'Réponse directe',
			directAnswer:
				'Clock-It (sur Google Play sous le nom Repeat Alarm Clock: Clock-It) est une alternative légère à Alarmy sur Android. Les séquences d\'alarmes répétitives (par exemple de 06:30 à 07:15 toutes les 2 minutes) sont gratuites, les missions incluent maths, secouer, Item Hunt et pompes, et Clock-It Premium propose un achat unique à vie.',
			tableHeading: 'Clock-It vs Alarmy sur Android',
			tableIntro:
				'Comparaison directe sur les alarmes de secours, les missions de réveil, la simplicité et le tarif.',
			colFeature: 'Critère',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Alarmes de secours répétitives',
					clockIt: 'Un écran et un interrupteur génèrent toute la plage toutes les 1 à 60 minutes.',
					competitor: 'Chaque alarme supplémentaire doit être créée et coupée à la main.'
				},
				{
					feature: 'Missions de réveil',
					clockIt: 'Maths, secouer le téléphone, Item Hunt caméra et pompes.',
					competitor: 'Maths, code-barres, photo fixe, squats, mémoire et frappe.'
				},
				{
					feature: 'Tarification',
					clockIt: 'Séries de base gratuites avec pub. Premium optionnel mensuel, annuel ou achat unique à vie.',
					competitor: 'Version gratuite avec pub. Alarmy Pro repose sur des abonnements récurrents.'
				},
				{
					feature: 'Volume et sonneries',
					clockIt: 'Volume fort forcé optionnel, sonneries aléatoires et libellés personnalisés.',
					competitor: 'Sonneries fortes, vérification de réveil et options selon l\'abonnement.'
				},
				{
					feature: 'Interface',
					clockIt: 'Material 3 clair et sombre sans actualités ni menus de suivi du sommeil.',
					competitor: 'Interface dense avec suivi du sommeil et fil matinal.'
				},
				{
					feature: 'Système',
					clockIt: 'Android uniquement.',
					competitor: 'Android et iOS.'
				}
			],
			whenAlarmyHeading: 'Quand Alarmy reste un meilleur choix',
			whenAlarmyIntro:
				'Clock-It reste volontairement focalisé sur les intervalles et quatre missions. Gardez Alarmy si vous utilisez :',
			whenAlarmyPoints: [
				'Le scan fixe d\'un code-barres ou QR code pour couper la sonnerie.',
				'Le suivi nocturne du sommeil intégré au réveil.',
				'Un iPhone (iOS), car Clock-It fonctionne uniquement sur Android.'
			],
			faqs: [
				{
					q: 'Quelle est la meilleure alternative gratuite à Alarmy sur Android en 2027 ?',
					a: 'Clock-It réunit des alarmes répétitives gratuites, quatre missions de réveil et une option d\'achat unique à vie sans abonnement imposé.'
				},
				{
					q: 'Puis-je couper toutes mes alarmes matinales en un geste si je me lève tôt ?',
					a: 'Oui. Chaque série d\'intervalles dispose d\'un interrupteur unique sur l\'écran d\'accueil.'
				},
				{
					q: 'Comment trouver Clock-It sur Google Play ?',
					a: 'Recherchez "Clock-It" ou "Repeat Alarm Clock: Clock-It" sur Google Play.'
				}
			]
		}
	}
};
