import type { LocalizedContent } from './types';

export const LOCALES_IT_PL: Record<'it' | 'pt' | 'nl' | 'pl', LocalizedContent> = {
	it: {
		slug: 'it',
		ctaDownload: 'Scarica su Google Play',
		ctaPlaySearchHint: 'Cerca "Clock-It" (Repeat Alarm Clock: Clock-It) su Google Play.',
		ctaAlarmyLink: 'Confronto: Clock-It vs Alarmy',
		ctaCalculatorLink: 'Apri il calcolatore di intervalli',
		ctaBackToLanding: 'Torna a Clock-It (Italiano)',
		updatedLabel: 'Aggiornato il 2 gen 2027',
		bylinePrefix: 'Di',
		bylineRole: 'sviluppatore Android e creatore di Clock-It',
		breadcrumbHome: 'Home',
		faqHeading: 'Domande frequenti',
		landing: {
			metaTitle: 'Clock-It: Sveglia gratis a intervalli ripetuti per Android',
			metaDescription:
				'Imposta ora di inizio, ora di fine e intervallo per programmare tutte le sveglie Android in 5 secondi, con missioni opzionali per chi ha il sonno pesante.',
			ogTitle: 'Clock-It: Una sola impostazione, tutte le sveglie nel mezzo',
			ogImageAlt: 'Anteprima di Clock-It, sveglia a intervalli ripetuti per Android',
			badge: 'Clock-It · Android (Italia)',
			h1: 'Una sola impostazione. Tutte le sveglie nel mezzo.',
			subtitle:
				'Scegli ora di inizio, ora di fine e intervallo (ogni 1, 2, 5, 10, 15 o 30 minuti). Clock-It programma l\'intera sequenza in pochi secondi sotto un unico interruttore.',
			directAnswerLabel: 'Risposta diretta',
			directAnswer:
				'Clock-It (su Google Play come Repeat Alarm Clock: Clock-It) crea un\'intera finestra di sveglie ripetute su Android da una sola schermata. Le serie di base sono gratuite e puoi aggiungere volume alto forzato, suonerie casuali e quattro missioni di risveglio (matematica, scuoti il telefono, Item Hunt con fotocamera e piegamenti).',
			trustBullets: [
				'Serie ripetute gratuite',
				'Un solo interruttore per fascia',
				'Quattro missioni di risveglio',
				'Cerca "Clock-It" su Google Play'
			],
			stepsHeading: 'Come impostare più sveglie in 5 secondi',
			stepsIntro:
				'Sostituisci 15 sveglie create a mano con un\'unica scheda pulita che puoi spegnere con un tocco.',
			steps: [
				{
					label: 'Passo 1',
					title: 'Scegli fascia e intervallo',
					desc: 'Ad esempio dalle 06:30 alle 07:15 ogni 5 minuti, con suoneria casuale, etichetta e missione opzionale.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Schermata di configurazione Clock-It con inizio, fine e intervallo'
				},
				{
					label: 'Passo 2',
					title: 'Controlla ogni orario',
					desc: 'Clock-It elenca ogni singolo squillo prima di salvare la serie.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Elenco di conferma degli orari programmati in Clock-It'
				},
				{
					label: 'Passo 3',
					title: 'Squillo a schermo intero',
					desc: 'Tema chiaro o scuro con volume alto forzato opzionale finché non sei davvero sveglio.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Schermata sveglia a schermo intero in modalità scura su Clock-It'
				}
			],
			missionsHeading: 'Quattro missioni per non spegnere la sveglia nel sonno',
			missionsIntro:
				'Abbina intervalli brevi da 2 o 5 minuti a un\'attività rapida per evitare di riaddormentarti.',
			missions: [
				{ name: 'Matematica', detail: 'Risolvi brevi calcoli prima di zittire la sveglia.' },
				{ name: 'Scuoti telefono', detail: 'Agita lo smartphone con decisione per spegnerla.' },
				{ name: 'Item Hunt', detail: 'Alzati e inquadra un oggetto reale con la fotocamera.' },
				{ name: 'Piegamenti', detail: 'Ripetizioni contate dal sensore di prossimità.' }
			],
			routinesHeading: 'Utile per tutta la giornata',
			routines: [
				{
					title: 'Sonno pesante e ADHD',
					desc: 'Sveglie ogni 1 o 5 minuti più missioni eliminano le pause lunghe in cui ti riaddormenti.'
				},
				{
					title: 'Studio e Pomodoro',
					desc: 'Blocchi automatici ogni 25 minuti per 3 ore senza sbloccare il telefono.'
				},
				{
					title: 'Farmaci e idratazione',
					desc: 'Promemoria sonori ogni 1, 2, 3 o 4 ore solo durante il giorno.'
				},
				{
					title: 'Voli e turni mattutini',
					desc: 'Uno squillo ogni 10 minuti nell\'ultima ora prima di uscire.'
				}
			],
			batteryHeading: 'Controllo rapido per Samsung, Xiaomi, OnePlus e Pixel',
			batteryIntro:
				'Per evitare che il risparmio energetico Android ritardi una sveglia di notte, verifica queste due voci:',
			batteryTips: [
				'Apri Info app, tocca Batteria e imposta Senza restrizioni.',
				'Consenti Sveglie e promemoria e abilita le sveglie in Non disturbare.'
			],
			closingHeading: 'Imposta una volta. Svegliati in orario.',
			closingText:
				'Scarica Clock-It gratis su Android e gestisci l\'intera serie di sveglie da un solo interruttore.',
			faqs: [
				{
					q: 'Come impostare una sveglia ogni 5 minuti su Android senza aggiungerle a mano?',
					a: 'Apri Clock-It, imposta ora di inizio (es. 06:30), ora di fine (07:15) e intervallo di 5 minuti. L\'app genera tutte le 10 sveglie sotto un solo interruttore.'
				},
				{
					q: 'Clock-It è gratis o richiede un abbonamento?',
					a: 'Le serie di sveglie ripetute di base sono gratuite con pubblicità. Clock-It Premium è opzionale e offre piano mensile, annuale o sblocco a vita con pagamento unico.'
				},
				{
					q: 'La sveglia suona anche con il telefono in silenzioso?',
					a: 'Sì. Android separa il volume della sveglia dalla suoneria delle chiamate e Clock-It aggiunge il volume alto forzato opzionale.'
				},
				{
					q: 'Clock-It è una buona alternativa gratuita ad Alarmy?',
					a: 'Sì. Offre intervalli ripetuti gratuiti, quattro missioni di risveglio e un\'opzione di pagamento unico a vita in un\'app Material 3 più leggera.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Alternativa gratuita ad Alarmy per Android senza abbonamento fisso (2027) | Clock-It',
			metaDescription:
				'Confronta Clock-It e Alarmy su Android: intervalli ripetuti gratis, missioni matematica, scuoti e piegamenti, e licenza opzionale a vita.',
			ogImageAlt: 'Confronto tra Clock-It e Alarmy su Android',
			category: 'Confronto · Android (Italiano)',
			h1: 'Alternativa gratuita ad Alarmy per Android con intervalli e missioni',
			subtitle:
				'Cerchi una sveglia leggera con missioni e backup automatici senza abbonamento mensile obbligatorio? Confronta Clock-It e Alarmy.',
			directAnswerLabel: 'Risposta diretta',
			directAnswer:
				'Clock-It (su Google Play come Repeat Alarm Clock: Clock-It) è un\'alternativa leggera ad Alarmy per Android. Genera sequenze di sveglie ripetute gratis (ad esempio 06:30-07:15 ogni 2 minuti), include missioni opzionali di matematica, scuoti, Item Hunt e piegamenti, e offre uno sblocco a vita una tantum.',
			tableHeading: 'Clock-It vs Alarmy su Android',
			tableIntro:
				'Confronto pratico su sveglie di riserva, missioni di risveglio, interfaccia e prezzi.',
			colFeature: 'Funzione',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Sveglie di riserva ripetute',
					clockIt: 'Una schermata e un interruttore generano l\'intera fascia ogni 1-60 minuti.',
					competitor: 'Ogni sveglia di riserva va creata e spenta singolarmente.'
				},
				{
					feature: 'Missioni di risveglio',
					clockIt: 'Matematica, scuoti telefono, Item Hunt con fotocamera e piegamenti.',
					competitor: 'Matematica, codice a barre, foto fissa, squat, memoria e scrittura.'
				},
				{
					feature: 'Prezzi e piano gratis',
					clockIt: 'Serie base gratis con annunci. Premium opzionale mensile, annuale o acquisto unico a vita.',
					competitor: 'Gratis con annunci. Alarmy Pro richiede abbonamenti ricorrenti.'
				},
				{
					feature: 'Volume e suoni',
					clockIt: 'Volume alto forzato opzionale, suonerie casuali ed etichette personalizzate.',
					competitor: 'Suonerie forti, controllo risveglio e funzioni legate al piano Pro.'
				},
				{
					feature: 'Interfaccia',
					clockIt: 'Material 3 chiaro e scuro senza notizie o menu di monitoraggio del sonno.',
					competitor: 'Interfaccia densa con analisi del sonno e notizie mattutine.'
				},
				{
					feature: 'Piattaforma',
					clockIt: 'Solo Android.',
					competitor: 'Android e iOS.'
				}
			],
			whenAlarmyHeading: 'Quando Alarmy resta la scelta migliore',
			whenAlarmyIntro:
				'Clock-It punta su velocità e intervalli. Restano motivi validi per scegliere Alarmy se usi:',
			whenAlarmyPoints: [
				'Scansione fissa di codici a barre o QR per fermare la sveglia.',
				'Monitoraggio notturno del sonno integrato nella sveglia.',
				'Un iPhone (iOS), poiché Clock-It è disponibile solo su Android.'
			],
			faqs: [
				{
					q: 'Qual è la migliore alternativa gratuita ad Alarmy su Android nel 2027?',
					a: 'Clock-It unisce intervalli ripetuti gratuiti, quattro missioni di risveglio e un acquisto unico a vita opzionale senza vincolo di abbonamento.'
				},
				{
					q: 'Se mi sveglio presto posso spegnere tutte le sveglie con un tocco?',
					a: 'Sì. L\'intera serie è raggruppata in una scheda con un unico interruttore.'
				},
				{
					q: 'Come trovo Clock-It su Google Play?',
					a: 'Cerca "Clock-It" o "Repeat Alarm Clock: Clock-It" su Google Play.'
				}
			]
		}
	},

	pt: {
		slug: 'pt',
		ctaDownload: 'Transferir no Google Play',
		ctaPlaySearchHint: 'Pesquise "Clock-It" (Repeat Alarm Clock: Clock-It) no Google Play.',
		ctaAlarmyLink: 'Ver comparação: Clock-It vs Alarmy',
		ctaCalculatorLink: 'Abrir calculadora de intervalos',
		ctaBackToLanding: 'Voltar para Clock-It (Português)',
		updatedLabel: 'Atualizado em 2 jan 2027',
		bylinePrefix: 'Por',
		bylineRole: 'programador Android e criador do Clock-It',
		breadcrumbHome: 'Início',
		faqHeading: 'Perguntas frequentes',
		landing: {
			metaTitle: 'Clock-It: Despertador grátis com intervalos repetitivos para Android',
			metaDescription:
				'Defina hora de início, hora de fim e intervalo para agendar vários alarmes Android de uma só vez, com missões opcionais para sono pesado.',
			ogTitle: 'Clock-It: Uma configuração, todos os alarmes pelo meio',
			ogImageAlt: 'Pré-visualização do Clock-It, despertador com intervalos repetitivos no Android',
			badge: 'Clock-It · Android (Portugal e Brasil)',
			h1: 'Uma configuração. Todos os alarmes pelo meio.',
			subtitle:
				'Escolha hora de início, hora de fim e intervalo (1, 2, 5, 10, 15 ou 30 minutos). O Clock-It agenda toda a sequência em segundos atrás de um único botão.',
			directAnswerLabel: 'Resposta direta',
			directAnswer:
				'O Clock-It (no Google Play como Repeat Alarm Clock: Clock-It) cria automaticamente uma sequência completa de alarmes repetitivos no Android a partir de um ecrã. As séries básicas são gratuitas e suportam volume alto forçado, toques aleatórios e quatro missões para acordar (matemática, agitar o telemóvel, Item Hunt com câmara e flexões).',
			trustBullets: [
				'Séries repetitivas grátis',
				'Um botão para toda a sequência',
				'Quatro missões para acordar',
				'Pesquise "Clock-It" no Google Play'
			],
			stepsHeading: 'Como agendar vários alarmes em 5 segundos',
			stepsIntro:
				'Troque 15 alarmes criados à mão por um único bloco limpo que desliga com um toque.',
			steps: [
				{
					label: 'Passo 1',
					title: 'Defina janela e intervalo',
					desc: 'Por exemplo, das 06:30 às 07:15 a cada 5 minutos, com som aleatório, etiqueta e missão opcional.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Ecrã de configuração do Clock-It com início, fim e intervalo'
				},
				{
					label: 'Passo 2',
					title: 'Confirme cada horário',
					desc: 'O Clock-It lista cada toque exato antes de guardar a sequência.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Lista de confirmação dos horários agendados no Clock-It'
				},
				{
					label: 'Passo 3',
					title: 'Alarme alto em ecrã inteiro',
					desc: 'Tema claro ou escuro com volume alto forçado opcional até acordar de verdade.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Ecrã de alarme a tocar em modo escuro no Clock-It'
				}
			],
			missionsHeading: 'Quatro missões para não desligar o alarme a dormir',
			missionsIntro:
				'Combine intervalos de 2 ou 5 minutos com uma tarefa ativa para travar o piloto automático.',
			missions: [
				{ name: 'Matemática', detail: 'Resolva contas rápidas para silenciar o alarme.' },
				{ name: 'Agitar telemóvel', detail: 'Agite o aparelho com firmeza antes do silêncio.' },
				{ name: 'Item Hunt', detail: 'Levante-se e fotografe um objeto real com a câmara.' },
				{ name: 'Flexões', detail: 'Repetições contadas pelo sensor de proximidade.' }
			],
			routinesHeading: 'Útil ao longo de todo o dia',
			routines: [
				{
					title: 'Sono pesado e PHDA/TDAH',
					desc: 'Alarmes a cada 1 a 5 minutos com missões não deixam espaço silencioso para voltar a dormir.'
				},
				{
					title: 'Estudo e Pomodoro',
					desc: 'Blocos automáticos de 25 minutos durante 3 horas sem reiniciar temporizadores.'
				},
				{
					title: 'Medicação e água',
					desc: 'Alarmes diurnos a cada 1, 2, 3 ou 4 horas que param antes de dormir.'
				},
				{
					title: 'Voos e turnos cedo',
					desc: 'Um toque a cada 10 minutos na última hora antes de sair de casa.'
				}
			],
			batteryHeading: 'Definição importante para Samsung, Xiaomi, OnePlus e Pixel',
			batteryIntro:
				'Para garantir que a poupança de bateria do Android nunca atrasa o despertador à noite, verifique dois pontos:',
			batteryTips: [
				'Abra Informações da aplicação, toque em Bateria e escolha Sem restrições.',
				'Permita Alarmes e lembretes e ative Alarmes em Não incomodar.'
			],
			closingHeading: 'Configure uma vez. Acorde a horas.',
			closingText:
				'Transfira o Clock-It grátis no Android e controle toda a sequência de alarmes num só botão.',
			faqs: [
				{
					q: 'Como colocar um alarme de 5 em 5 minutos no Android sem criar um a um?',
					a: 'Abra o Clock-It, escolha hora de início (ex. 06:30), hora de fim (07:15) e intervalo de 5 minutos. A aplicação cria todos os 10 alarmes atrás de um único botão.'
				},
				{
					q: 'O Clock-It é gratuito ou exige subscrição mensal?',
					a: 'As séries básicas de alarmes repetitivos são grátis com anúncios. O Clock-It Premium é opcional e inclui plano mensal, anual ou pagamento único vitalício.'
				},
				{
					q: 'O alarme toca mesmo em modo silêncio?',
					a: 'Sim. O Android separa o volume de alarme do toque de chamadas e o Clock-It oferece volume alto forçado opcional.'
				},
				{
					q: 'O Clock-It é uma boa alternativa grátis ao Alarmy no Android?',
					a: 'Sim. Junta intervalos repetitivos gratuitos, quatro missões para acordar e compra vitalícia única numa interface Material 3 mais leve.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Alternativa grátis ao Alarmy para Android sem subscrição obrigatória (2027) | Clock-It',
			metaDescription:
				'Compare Clock-It e Alarmy no Android: intervalos repetitivos grátis, missões de matemática, agitar e flexões, e opção de pagamento único vitalício.',
			ogImageAlt: 'Comparação entre Clock-It e Alarmy no Android',
			category: 'Comparação · Android (Português)',
			h1: 'Alternativa grátis ao Alarmy para Android com intervalos e missões',
			subtitle:
				'Quer um despertador mais leve com missões e alarmes de reforço sem ficar preso a uma mensalidade? Compare o Clock-It com o Alarmy.',
			directAnswerLabel: 'Resposta direta',
			directAnswer:
				'O Clock-It (no Google Play como Repeat Alarm Clock: Clock-It) é uma alternativa leve ao Alarmy no Android. Cria sequências de alarmes repetitivos grátis (por exemplo 06:30 às 07:15 a cada 2 minutos), soma missões opcionais de matemática, agitar, Item Hunt e flexões, e oferece desbloqueio vitalício único.',
			tableHeading: 'Clock-It vs Alarmy no Android',
			tableIntro:
				'Comparação direta de alarmes de reforço, missões para acordar, interface e preços.',
			colFeature: 'Funcionalidade',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Alarmes de reforço repetitivos',
					clockIt: 'Um ecrã e um botão geram toda a janela a cada 1 a 60 minutos.',
					competitor: 'Cada alarme extra tem de ser criado e desligado à mão.'
				},
				{
					feature: 'Missões para acordar',
					clockIt: 'Matemática, agitar o telemóvel, Item Hunt com câmara e flexões.',
					competitor: 'Matemática, código de barras, foto fixa, agachamentos, memória e escrita.'
				},
				{
					feature: 'Preços e plano grátis',
					clockIt: 'Séries básicas grátis com anúncios. Premium opcional mensal, anual ou compra vitalícia única.',
					competitor: 'Grátis com anúncios. Alarmy Pro depende de subscrições recorrentes.'
				},
				{
					feature: 'Volume e sons',
					clockIt: 'Volume alto forçado opcional, toques aleatórios e etiquetas personalizadas.',
					competitor: 'Toques altos, verificação de despertar e funções conforme o plano.'
				},
				{
					feature: 'Interface',
					clockIt: 'Material 3 claro e escuro sem notícias nem menus pesados de sono.',
					competitor: 'Interface densa com gráficos de sono e notícias matinais.'
				},
				{
					feature: 'Plataforma',
					clockIt: 'Apenas Android.',
					competitor: 'Android e iOS.'
				}
			],
			whenAlarmyHeading: 'Quando o Alarmy ainda faz mais sentido',
			whenAlarmyIntro:
				'O Clock-It foca-se em intervalos rápidos e quatro missões. Mantenha o Alarmy se precisa de:',
			whenAlarmyPoints: [
				'Leitura fixa de código de barras ou QR para desligar o alarme.',
				'Monitorização noturna de sono integrada no despertador.',
				'Suporte para iPhone (iOS), pois o Clock-It existe apenas para Android.'
			],
			faqs: [
				{
					q: 'Qual é a melhor alternativa grátis ao Alarmy no Android em 2027?',
					a: 'O Clock-It combina alarmes repetitivos grátis, quatro missões e desbloqueio vitalício único opcional sem subscrição obrigatória.'
				},
				{
					q: 'Posso desligar todos os alarmes da manhã de uma só vez?',
					a: 'Sim. Cada sequência fica num cartão único com um interruptor principal.'
				},
				{
					q: 'Como encontro o Clock-It no Google Play?',
					a: 'Pesquise "Clock-It" ou "Repeat Alarm Clock: Clock-It" no Google Play.'
				}
			]
		}
	},

	nl: {
		slug: 'nl',
		ctaDownload: 'Download op Google Play',
		ctaPlaySearchHint: 'Zoek "Clock-It" (Repeat Alarm Clock: Clock-It) op Google Play.',
		ctaAlarmyLink: 'Bekijk vergelijking: Clock-It vs Alarmy',
		ctaCalculatorLink: 'Open intervalcalculator',
		ctaBackToLanding: 'Terug naar Clock-It (Nederlands)',
		updatedLabel: 'Bijgewerkt op 2 jan 2027',
		bylinePrefix: 'Door',
		bylineRole: 'Android-ontwikkelaar en maker van Clock-It',
		breadcrumbHome: 'Home',
		faqHeading: 'Veelgestelde vragen',
		landing: {
			metaTitle: 'Clock-It: Gratis intervalwekker voor Android (elke 5 minuten)',
			metaDescription:
				'Stel een starttijd, eindtijd en interval één keer in en plan alle Android-wekkers in 5 seconden, met optionele wekmissies voor vaste slapers.',
			ogTitle: 'Clock-It: Eén instelling, elke wekker ertussenin',
			ogImageAlt: 'Voorbeeld van Clock-It intervalwekker voor Android',
			badge: 'Clock-It · Android (Nederland en België)',
			h1: 'Eén instelling. Elke wekker ertussenin.',
			subtitle:
				'Kies een starttijd, eindtijd en interval (elke 1, 2, 5, 10, 15 of 30 minuten). Clock-It plant de hele reeks in seconden achter één schakelaar zodat je geen 20 losse wekkers hoeft te zetten.',
			directAnswerLabel: 'Direct antwoord',
			directAnswer:
				'Clock-It (op Google Play als Repeat Alarm Clock: Clock-It) maakt in één keer een complete reeks herhalende wekkers op Android. De basisreeksen zijn gratis en uit te breiden met geforceerd luid volume, willekeurige beltonen en vier wekmissies (rekenen, telefoon schudden, Item Hunt met camera en push-ups).',
			trustBullets: [
				'Gratis basis-intervalreeksen',
				'Eén schakelaar per tijdvak',
				'Vier wekmissies',
				'Zoek "Clock-It" op Google Play'
			],
			stepsHeading: 'Meerdere wekkers instellen in 5 seconden',
			stepsIntro:
				'Vervang 15 losse wekkers door één overzichtelijk blok dat je met één tik uitzet.',
			steps: [
				{
					label: 'Stap 1',
					title: 'Kies tijdvak en interval',
					desc: 'Bijvoorbeeld 06:30 tot 07:15 elke 5 minuten, met willekeurige toon, label en optionele missie.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Clock-It instelscherm met starttijd, eindtijd en interval'
				},
				{
					label: 'Stap 2',
					title: 'Controleer elke wektijd',
					desc: 'Clock-It toont vooraf alle exacte tijden in één lijst voordat je opslaat.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Overzicht van alle geplande wektijden in Clock-It'
				},
				{
					label: 'Stap 3',
					title: 'Luid wekscherm op volledig scherm',
					desc: 'Licht of donker thema met optioneel geforceerd luid volume tot je echt wakker bent.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Volledig wekscherm in donkere modus in Clock-It'
				}
			],
			missionsHeading: 'Vier wekmissies tegen automatisch wegdrukken',
			missionsIntro:
				'Combineer korte intervallen van 2 of 5 minuten met een actieve taak zodat je niet doorslaapt.',
			missions: [
				{ name: 'Rekenen', detail: 'Los korte sommen op voordat het geluid stopt.' },
				{ name: 'Schudden', detail: 'Schud je telefoon stevig om de wekker te stoppen.' },
				{ name: 'Item Hunt', detail: 'Stap uit bed en scan een alledaags object met de camera.' },
				{ name: 'Push-ups', detail: 'Herhalingen geteld via de nabijheidssensor.' }
			],
			routinesHeading: 'Handig voor de hele dag',
			routines: [
				{
					title: 'Vaste slapers en ADHD',
					desc: 'Wekkers elke 1 tot 5 minuten plus missies laten geen stille pauze om weer in slaap te vallen.'
				},
				{
					title: 'Pomodoro en studie',
					desc: 'Automatische blokken van 25 minuten gedurende 3 uur zonder steeds een timer te herstarten.'
				},
				{
					title: 'Medicatie en water',
					desc: 'Hoorbare herinneringen elke 1, 2, 3 of 4 uur die voor bedtijd stoppen.'
				},
				{
					title: 'Vroege vluchten en diensten',
					desc: 'Elke 10 minuten een wekker in het laatste uur voor vertrek.'
				}
			],
			batteryHeading: 'Belangrijke controle voor Samsung, Xiaomi, OnePlus en Pixel',
			batteryIntro:
				'Voorkom dat Android-batterijbeheer een wekker vertraagt door deze twee instellingen te controleren:',
			batteryTips: [
				'Open App-info, tik op Batterij en kies Onbeperkt.',
				'Schakel Wekkers en herinneringen in en sta wekkers toe bij Niet storen.'
			],
			closingHeading: 'Eén keer instellen. Op tijd wakker.',
			closingText:
				'Download Clock-It gratis op Android en bedien je hele wekreeks met één schakelaar.',
			faqs: [
				{
					q: 'Hoe zet ik op Android elke 5 minuten een wekker zonder ze los toe te voegen?',
					a: 'Open Clock-It, kies een starttijd (bijv. 06:30), eindtijd (07:15) en een interval van 5 minuten. De app plant automatisch alle 10 wekkers onder één schakelaar.'
				},
				{
					q: 'Is Clock-It gratis of heb ik een abonnement nodig?',
					a: 'De basis-intervalreeksen zijn gratis met advertenties. Clock-It Premium is optioneel en biedt naast maand- en jaarplannen ook een eenmalige levenslange ontgrendeling.'
				},
				{
					q: 'Gaat de wekker ook af op stil of trillen?',
					a: 'Ja. Android gebruikt een apart wekkervolume en Clock-It heeft optioneel geforceerd luid volume.'
				},
				{
					q: 'Is Clock-It een goed gratis alternatief voor Alarmy?',
					a: 'Ja. Je krijgt gratis herhalende intervallen, vier wekmissies en een eenmalige lifetime-optie in een lichtere Material 3-app.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Gratis alternatief voor Alarmy op Android zonder verplicht abonnement (2027) | Clock-It',
			metaDescription:
				'Vergelijk Clock-It en Alarmy op Android: gratis herhalende intervallen, reken-, schud- en push-upmissies en een eenmalige levenslange ontgrendeling.',
			ogImageAlt: 'Vergelijking tussen Clock-It en Alarmy op Android',
			category: 'Vergelijking · Android (Nederlands)',
			h1: 'Gratis alternatief voor Alarmy op Android met intervallen en missies',
			subtitle:
				'Wil je wekmissies en automatische reservewekkers zonder maandelijks abonnement? Bekijk de vergelijking tussen Clock-It en Alarmy.',
			directAnswerLabel: 'Direct antwoord',
			directAnswer:
				'Clock-It (op Google Play als Repeat Alarm Clock: Clock-It) is een lichter Android-alternatief voor Alarmy. Basisreeksen met herhalende intervallen (bijv. 06:30 tot 07:15 elke 2 minuten) zijn gratis, optionele missies omvatten rekenen, schudden, Item Hunt en push-ups, en Clock-It Premium biedt een eenmalige levenslange aankoop.',
			tableHeading: 'Clock-It vs Alarmy op Android',
			tableIntro:
				'Eerlijk overzicht van reservewekkers, wekmissies, interface en prijsmodel.',
			colFeature: 'Functie',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Herhalende reservewekkers',
					clockIt: 'Eén scherm en één schakelaar plannen alle wekkers elke 1 tot 60 minuten.',
					competitor: 'Elke reservewekker moet los worden aangemaakt en uitgezet.'
				},
				{
					feature: 'Wekmissies',
					clockIt: 'Rekenen, telefoon schudden, Item Hunt (camera) en push-ups.',
					competitor: 'Rekenen, barcode/QR, vaste foto, squats, geheugen en typen.'
				},
				{
					feature: 'Prijsmodel',
					clockIt: 'Basisreeksen gratis met advertenties. Optioneel maand, jaar of eenmalig levenslang.',
					competitor: 'Gratis met advertenties. Alarmy Pro werkt met doorlopende abonnementen.'
				},
				{
					feature: 'Volume en geluid',
					clockIt: 'Optioneel geforceerd luid volume, willekeurige beltonen en eigen labels.',
					competitor: 'Luide tonen, wakker-check en extra opties afhankelijk van abonnement.'
				},
				{
					feature: 'Interface',
					clockIt: 'Rustig Material 3 (licht en donker) zonder nieuwsfeed of slaapmenu\'s.',
					competitor: 'Volle interface met slaapgrafieken en ochtendnieuws.'
				},
				{
					feature: 'Platform',
					clockIt: 'Alleen Android.',
					competitor: 'Android en iOS.'
				}
			],
			whenAlarmyHeading: 'Wanneer Alarmy nog steeds beter past',
			whenAlarmyIntro:
				'Clock-It blijft bewust compact. Kies Alarmy als je niet zonder deze functies kunt:',
			whenAlarmyPoints: [
				'Vaste barcode- of QR-scans om de wekker te stoppen.',
				'Ingebouwde nachtelijke slaaptracking in dezelfde app.',
				'iPhone-ondersteuning (iOS), want Clock-It is alleen voor Android.'
			],
			faqs: [
				{
					q: 'Wat is in 2027 het beste gratis alternatief voor Alarmy op Android?',
					a: 'Clock-It combineert gratis intervalwekkers, vier wekmissies en een eenmalige lifetime-optie zonder verplicht abonnement.'
				},
				{
					q: 'Kan ik alle ochtendwekkers tegelijk uitzetten als ik vroeg wakker ben?',
					a: 'Ja. Elke intervalreeks staat in één kaart met één hoofdschakelaar.'
				},
				{
					q: 'Hoe vind ik Clock-It op Google Play?',
					a: 'Zoek naar "Clock-It" of "Repeat Alarm Clock: Clock-It" op Google Play.'
				}
			]
		}
	},

	pl: {
		slug: 'pl',
		ctaDownload: 'Pobierz z Google Play',
		ctaPlaySearchHint: 'Wyszukaj "Clock-It" (Repeat Alarm Clock: Clock-It) w Google Play.',
		ctaAlarmyLink: 'Porównanie: Clock-It vs Alarmy',
		ctaCalculatorLink: 'Otwórz kalkulator interwałów',
		ctaBackToLanding: 'Wróć do Clock-It (Polski)',
		updatedLabel: 'Zaktualizowano 2 sty 2027',
		bylinePrefix: 'Autor:',
		bylineRole: 'programista Android i twórca Clock-It',
		breadcrumbHome: 'Strona główna',
		faqHeading: 'Najczęstsze pytania',
		landing: {
			metaTitle: 'Clock-It: Darmowy budzik interwałowy na Androida (co 5 minut)',
			metaDescription:
				'Ustaw godzinę startu, końca i odstęp raz, aby zaplanować serię budzików na Androidzie w 5 sekund, z opcjonalnymi misjami wybudzania dla śpiochów.',
			ogTitle: 'Clock-It: Jedno ustawienie, każdy alarm pomiędzy',
			ogImageAlt: 'Podgląd aplikacji Clock-It, budzika interwałowego na Androida',
			badge: 'Clock-It · Android (Polska)',
			h1: 'Jedno ustawienie. Każdy alarm pomiędzy.',
			subtitle:
				'Wybierz godzinę startu, godzinę końca i interwał (co 1, 2, 5, 10, 15 lub 30 minut). Clock-It zaplanuje całą serię w kilka sekund pod jednym przełącznikiem zamiast 20 ręcznych alarmów.',
			directAnswerLabel: 'Krótka odpowiedź',
			directAnswer:
				'Clock-It (w Google Play jako Repeat Alarm Clock: Clock-It) automatycznie tworzy serię powtarzających się alarmów na Androidzie z jednego ekranu. Podstawowe serie interwałowe są darmowe, a dodatkowo możesz włączyć wymuszoną wysoką głośność, losowe dzwonki oraz cztery misje wybudzania (matematyka, potrząsanie telefonem, Item Hunt aparatem i pompki).',
			trustBullets: [
				'Darmowe serie interwałowe',
				'Jeden przełącznik dla całego okna',
				'Cztery misje wybudzania',
				'Szukaj "Clock-It" w Google Play'
			],
			stepsHeading: 'Jak ustawić wiele alarmów w 5 sekund',
			stepsIntro:
				'Zastąp 15 osobnych budzików jedną czystą kartą, którą wyłączysz jednym kliknięciem po wstaniu.',
			steps: [
				{
					label: 'Krok 1',
					title: 'Wybierz okno i interwał',
					desc: 'Na przykład od 6:00 do 6:45 co 5 minut, z losowym dzwonkiem, etykietą i opcjonalną misją.',
					screenshot: '/screenshots/step2-configure.webp',
					alt: 'Ekran konfiguracji Clock-It z godziną startu, końca i interwałem'
				},
				{
					label: 'Krok 2',
					title: 'Sprawdź każdą godzinę',
					desc: 'Clock-It pokazuje dokładną listę wszystkich zaplanowanych alarmów przed zapisaniem.',
					screenshot: '/screenshots/step3-scheduled.webp',
					alt: 'Lista potwierdzenia zaplanowanych godzin w Clock-It'
				},
				{
					label: 'Krok 3',
					title: 'Głośny alarm na pełnym ekranie',
					desc: 'Jasny lub ciemny motyw z opcjonalną wymuszoną głośnością, dopóki naprawdę się nie obudzisz.',
					screenshot: '/screenshots/ringing-dark.webp',
					alt: 'Pełnoekranowy alarm w trybie ciemnym w Clock-It'
				}
			],
			missionsHeading: 'Cztery misje, które kończą wyłączanie budzika przez sen',
			missionsIntro:
				'Połącz krótkie odstępy 2 lub 5 minut z aktywnym zadaniem, aby nie zasnąć ponownie.',
			missions: [
				{ name: 'Matematyka', detail: 'Rozwiąż szybkie działania, aby wyłączyć dźwięk.' },
				{ name: 'Potrząsanie', detail: 'Potrząśnij energicznie telefonem przed wyciszeniem.' },
				{ name: 'Item Hunt', detail: 'Wstań i zeskanuj zwykły przedmiot aparatem.' },
				{ name: 'Pompki', detail: 'Powtórzenia liczone czujnikiem zbliżeniowym.' }
			],
			routinesHeading: 'Przydatny przez cały dzień',
			routines: [
				{
					title: 'Głęboki sen i ADHD',
					desc: 'Alarmy co 1 do 5 minut z misjami nie zostawiają długiej ciszy na powrót do snu.'
				},
				{
					title: 'Pomodoro i nauka',
					desc: 'Automatyczne bloki co 25 minut przez 3 godziny bez ciągłego resetowania minutnika.'
				},
				{
					title: 'Leki i nawodnienie',
					desc: 'Głośne przypomnienia co 1, 2, 3 lub 4 godziny tylko w ciągu dnia.'
				},
				{
					title: 'Wczesne loty i zmiany',
					desc: 'Dzwonek co 10 minut w ostatniej godzinie przed wyjściem z domu.'
				}
			],
			batteryHeading: 'Ważne ustawienie na Samsung, Xiaomi, OnePlus i Pixel',
			batteryIntro:
				'Aby oszczędzanie baterii Androida nie opóźniło budzika w nocy, sprawdź te dwie opcje:',
			batteryTips: [
				'Otwórz Informacje o aplikacji, wejdź w Bateria i wybierz Bez ograniczeń.',
				'Włącz uprawnienie Alarmy i przypomnienia oraz zezwól na alarmy w trybie Nie przeszkadzać.'
			],
			closingHeading: 'Ustaw raz. Wstań na czas.',
			closingText:
				'Pobierz Clock-It za darmo na Androida i zarządzaj całą serią budzików jednym przełącznikiem.',
			faqs: [
				{
					q: 'Jak ustawić budzik co 5 minut na Androidzie bez dodawania każdego ręcznie?',
					a: 'Otwórz Clock-It, podaj godzinę startu (np. 6:00), godzinę końca (6:45) i interwał 5 minut. Aplikacja zaplanuje wszystkie 10 alarmów pod jednym przełącznikiem.'
				},
				{
					q: 'Czy Clock-It jest darmowy, czy wymaga abonamentu?',
					a: 'Podstawowe serie budzików interwałowych są darmowe z reklamami. Clock-It Premium jest opcjonalne i oferuje plan miesięczny, roczny lub jednorazowe odblokowanie dożywotnie.'
				},
				{
					q: 'Czy alarm zadzwoni na wyciszonym telefonie?',
					a: 'Tak. Android rozdziela głośność alarmu od dzwonka połączeń, a Clock-It dodaje opcjonalną wymuszoną wysoką głośność.'
				},
				{
					q: 'Czy Clock-It to dobra darmowa alternatywa dla Alarmy na Androida?',
					a: 'Tak. Łączy darmowe serie interwałowe, cztery misje wybudzania i jednorazową licencję dożywotnią w lżejszym interfejsie Material 3.'
				}
			]
		},
		alarmy: {
			metaTitle: 'Darmowa alternatywa dla Alarmy na Androida bez abonamentu (2027) | Clock-It',
			metaDescription:
				'Porównaj Clock-It i Alarmy na Androidzie: darmowe budziki interwałowe, misje matematyka, potrząsanie i pompki oraz opcjonalny jednorazowy wykup dożywotni.',
			ogImageAlt: 'Porównanie Clock-It i Alarmy na Androida',
			category: 'Porównanie · Android (Polski)',
			h1: 'Darmowa alternatywa dla Alarmy na Androida z interwałami i misjami',
			subtitle:
				'Szukasz lżejszego budzika z misjami i alarmami zapasowymi bez przymusowej subskrypcji miesięcznej? Porównaj Clock-It z Alarmy.',
			directAnswerLabel: 'Bezpośrednia odpowiedź',
			directAnswer:
				'Clock-It (w Google Play jako Repeat Alarm Clock: Clock-It) to lżejsza alternatywa dla Alarmy na Androida. Darmowe serie interwałowe (np. 6:00 do 6:45 co 2 minuty) działają pod jednym przełącznikiem, opcjonalne misje obejmują matematykę, potrząsanie, Item Hunt i pompki, a Clock-It Premium oferuje jednorazowe odblokowanie dożywotnie.',
			tableHeading: 'Clock-It vs Alarmy na Androidzie',
			tableIntro:
				'Konkretne porównanie alarmów zapasowych, misji wybudzania, wyglądu i cennika.',
			colFeature: 'Funkcja',
			colClockIt: 'Clock-It',
			colAlarmy: 'Alarmy',
			rows: [
				{
					feature: 'Powtarzające się alarmy zapasowe',
					clockIt: 'Jeden ekran i jeden przełącznik planują całą serię co 1 do 60 minut.',
					competitor: 'Każdy alarm zapasowy trzeba dodać i wyłączyć osobno.'
				},
				{
					feature: 'Misje wybudzania',
					clockIt: 'Matematyka, potrząsanie telefonem, Item Hunt aparatem i pompki.',
					competitor: 'Matematyka, kod kreskowy/QR, zdjęcie, przysiady, pamięć i przepisywanie.'
				},
				{
					feature: 'Model cenowy',
					clockIt: 'Podstawowe serie darmowe z reklamami. Premium opcjonalne: miesiąc, rok lub jednorazowo dożywotnio.',
					competitor: 'Wersja darmowa z reklamami. Alarmy Pro opiera się na subskrypcji.'
				},
				{
					feature: 'Głośność i dzwonki',
					clockIt: 'Opcjonalna wymuszona wysoka głośność, losowe dzwonki i własne etykiety.',
					competitor: 'Głośne dźwięki, kontrola wybudzenia i funkcje zależne od planu.'
				},
				{
					feature: 'Interfejs',
					clockIt: 'Przejrzysty Material 3 (jasny i ciemny) bez wiadomości i rozbudowanych wykresów snu.',
					competitor: 'Rozbudowany ekran ze śledzeniem snu i porannymi wiadomościami.'
				},
				{
					feature: 'Platforma',
					clockIt: 'Tylko Android.',
					competitor: 'Android i iOS.'
				}
			],
			whenAlarmyHeading: 'Kiedy Alarmy nadal wygrywa',
			whenAlarmyIntro:
				'Clock-It skupia się na szybkich interwałach i czterech misjach. Zostań przy Alarmy, jeśli potrzebujesz:',
			whenAlarmyPoints: [
				'Skanowania stałego kodu kreskowego lub QR do wyłączenia budzika.',
				'Nocnego monitorowania snu wbudowanego w aplikację budzika.',
				'Wersji na iPhone (iOS), ponieważ Clock-It działa wyłącznie na Androidzie.'
			],
			faqs: [
				{
					q: 'Jaka jest najlepsza darmowa alternatywa dla Alarmy na Androida w 2027 roku?',
					a: 'Clock-It łączy darmowe budziki interwałowe, cztery misje wybudzania i opcjonalną jednorazową licencję dożywotnią bez obowiązkowego abonamentu.'
				},
				{
					q: 'Czy mogę wyłączyć wszystkie poranne alarmy jednym kliknięciem?',
					a: 'Tak. Cała seria znajduje się na jednej karcie z jednym przełącznikiem.'
				},
				{
					q: 'Jak znaleźć Clock-It w Google Play?',
					a: 'Wpisz "Clock-It" lub "Repeat Alarm Clock: Clock-It" w Google Play.'
				}
			]
		}
	}
};
