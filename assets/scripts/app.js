/**
 * Frequency options:
 * - "weekly": every week
 * - "even_weeks": every even week
 * - "odd_weeks": every odd week
 * - "*_of_month": every (first | second | third | fourth | last) weekday of the month, where the weekday is specified in the "day" property
 * - "once": once on a specified date (DD-MM-YYYY) taken from the "day" property
 * - "except": exception to the previously defined frequency - expects a specific date in the "day" property
 */
const participants = [
    {
        "name": "Openstelling Informatieplein",
        "logo": {
            "filename": "logo_bibliotheekveendam.png",
            "alt": "Informatieplein"
                },
        "description": " ",
        "calendar": [
            {
                "day": "monday",
                "start": "13:00",
                "end": "16:00",
                "frequency": "weekly"
         },
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "weekly"
         }
             ],
        "calendar_summary": "Tijdens de kerstvakantie van eind december 2026 is het informatieplein gesloten van 21 december tot en met 3 januari."
    },
    {
        "name": "Hulp bij formulieren",
        "logo": {
            "filename": "logo_humanitas.png",
            "alt": "Humanitas"
        },
        "description": "Humanitas helpt bij vragen over het invullen van (digitale) formulieren of het aanvragen van toeslagen, subsidies en meer.",
        "calendar": [
            {
                "day": "monday",
                "start": "14:00",
                "end": "16:00",
                "frequency": "weekly"
            },
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "even_weeks"
            // },
            // {
            //     "day": "thursday",
            //     "start": "17:30",
            //     "end": "19:30",
            //     "frequency": "odd_weeks"
            }
        ],
        "calendar_summary": "Iedere maandag van 14:00 tot 16:00 uur en woensdag in de even weken van 10:00 tot 12:00 uur."
    },
     {
        "name": "Hulp digitale zaken",
        "logo": {
            "filename": "logo_bibliotheekveendam.png",
            "alt": "Bibliotheek Veeendam"
        },
        "description": "Vragen over je computer, e-reader, smartphone of tablet? Kom naar het digitaal spreekuur.",
        "calendar": [
            // {
            //     "day": "monday",
            //     "start": "14:00",
            //     "end": "16:00",
            //     "frequency": "weekly"
            // },
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "even_weeks"
            }
        ],
        "calendar_summary": "De even weken op woensdag van 10:00 tot 12:00 uur."
    },
   {
        "name": "Web in de wijk",
        "logo": {
            "filename": "logo_webwijk.png",
            "alt": "Web in de wijk"
        },
        "description": "Graag je digitale vaardigheden verbeteren? Informatie over digitale cursussen en voor vragen op digitaal gebied.",
        "calendar": [
            {
                "day": "monday",
                "start": "13:00",
                "end": "15:30",
                "frequency": "weekly"
            }
        ],
        "calendar_summary": "Op maandagen van 13:00 tot 15:30 uur."
    },
    {
        "name": "Informatiepunt digitale overheid",
        "logo": {
            "filename": "logo_bibliotheekveendam.png",
            "alt": "Bibliotheek Veendam"
        },
        "description": "Zaken regelen met de overheid: het moet steeds vaker online. Kun je hulp gebruiken? Kom dan naar het IDO.",
        "calendar": [
            {
                "day": "monday",
                "start": "14:00",
                "end": "16:00",
                "frequency": "weekly"
            },
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "even_weeks"
            }
        ],
        "calendar_summary": "Iedere maandag van 14:00 tot 16:00 uur en woensdag in de even weken van 10:00 tot 12:00 uur."
        },
    {
        "name": "Geheugenproblematiek",
        "logo": {
            "filename": "logo_loketgeheugen4.png",
            "alt": "Buurtzorg, Zorggroep Meander, De Basis"
        },
        "description": "Dit is een gezamenlijk spreekuur van deBasis, Meander, Buurtzorg en TSN.",
        "calendar": [
            {
                "day": "monday",
                "start": "14:00",
                "end": "16:00",
                "frequency": "weekly"
            }
        ],
        "calendar_summary": "Iedere maandag van 14:00 tot 16:00 uur."
    },
    {
        "name": "Inkomensconsulenten Gemeente Veendam",
        "logo": {
            "filename": "logo_gemeenteveendam.png",
            "alt": "loket inkomensconsulenten"
        },
        "description": "Inloopspreekuur Sociale Zaken Gemeente Veendam. Voor alle inwoners met vragen over onder andere: uitkering, bijzondere bijstand, inkomenstoeslag. Loop gerust binnen, we denken graag met je mee!",
        "calendar": [
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "weekly"
            }
        ],
        "calendar_summary": "Iedere woensdag van 10:00 tot 12:00 uur."
    },
    {
        "name": "Het Juridisch Loket",
        "logo": {
            "filename": "logo_juridischloket.png",
            "alt": "Juridisch Loket"
        },
        "description": "Gratis juridisch advies voor mensen met een laag inkomen.",
        "calendar": [
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "even_weeks"
            },
            {
                "day": "14-10-2026",
                "frequency": "except"
            },
            {
                "day": "28-10-2026",
                "frequency": "except"
            }
        ],
        "calendar_summary": "In de even weken op woensdag van 10:00 tot 12:00 uur, behalve tijdens schoolvakanties."
    },
    {
        "name": "Buurtgezinnen",
        "logo": {
            "filename": "logo_loketbuurtgezinnen.png",
            "alt": "Buurtgezinnen"
        },
        "description": "Inloopmoment van Buurtgezinnen. Heb je steun nodig of kun je het geven?",
        "calendar": [
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "odd_weeks"
            }
        ],
        "calendar_summary": "Oneven weken op woensdag van 10:00 tot 12:00 uur, behalve tijdens schoolvakanties."
    },
    {
        "name": "Vroegsignalering bij zorgen over geld",
        "logo": {
            "filename": "logo_gemeenteveendam.png",
            "alt": "Vroegsignalering!"
        },
        "description": "Heeft u moeite met het betalen van rekeningen of maakt u zich zorgen over uw geldzaken? Kom dan gratis en zonder afspraak langs bij het spreekuur van Vroegsignalering. Wij luisteren, denken mee en helpen u bij het vinden van een oplossing die bij u past.",
        "calendar": [
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "weekly"
            }
        ],
        "calendar_summary": "Wekelijks op woensdag van 10:00 tot 12:00 uur."
    },
    {
        "name": "Taalhuis spreekuur",
        "logo": {
            "filename": "logo_bibliotheekveendam.png",
            "alt": "Bibliotheek Veendam"
        },
        "description": "Elke week is er een spreekuur op het Informatieplein met de Taalhuiscoördinator. Samen bekijken jullie wat je nodig hebt en wat bij je past.",
        "calendar": [
            {
                "day": "monday",
                "start": "14:00",
                "end": "15:00",
                "frequency": "weekly"
            }
        ],
        "calendar_summary": "Op maandagen van 14:00 tot 15:00 uur."
    },
    {
        "name": "Acantus",
        "logo": {
            "filename": "logo_acantus.png",
            "alt": "Acantus"
        },
        "description": "Voor al je vragen over wonen. Wil je een woning huren of doorschuiven naar een ander huis, heb je vragen over leefbaarheid in je wijk?",
        "calendar": [
            {
                "day": "monday",
                "start": "14:00",
                "end": "16:00",
                "frequency": "first_of_month"
            },
           {
                "day": "monday",
                "start": "14:00",
                "end": "16:00",
                "frequency": "third_of_month"
            }
        ],
        "calendar_summary": "Iedere eerste en derde maandag van de maand van 14:00 tot 16:00 uur."
    },
    {
        "name": "VKB: Hulp bij geldzaken",
        "logo": {
            "filename": "Logo_VKB.png",
            "alt": "VKB"
        },
        "description": "Spreekuur VKB. Heb je moeite met het betalen van rekeningen of heb je financiëel advies nodig? Samen zorgen we voor financiële rust en stabiliteit.",
        "calendar": [
            {
                "day": "monday",
                "start": "13:00",
                "end": "15:00",
                "frequency": "even_weeks"
            },
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "odd_weeks"
            }
        ],
        "calendar_summary": "De even weken op maandag van 13:00 tot 15:00 uur."
    },
    {
        "name": "Vrijwilligers informatiepunt",
        "logo": {
            "filename": "logo_vip.png",
            "alt": "Vrijwilligers Informatiepunt"
        },
        "description": "Voor mensen die vrijwilligerswerk willen doen en voor organisaties die vrijwilligers zoeken",
        "calendar": [
            {
                "day": "monday",
                "start": "14:00",
                "end": "16:00",
                "frequency": "first_of_month"
            },
           {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "second_of_month"
            },
            {
                "day": "monday",
                "start": "14:00",
                "end": "16:00",
                "frequency": "third_of_month"
            },
            {
                "day": "wednesday",
                "start": "10:00",
                "end": "12:00",
                "frequency": "fourth_of_month"
            }
        ],
        "calendar_summary": "Iedere eerste en derde maandag van de maand van 14:00 tot 16:00 uur en tweede en vierde woensdag van de maand van 10:00 tot 12:00 uur."
    },
    {
        "name": "Spreekuur Bureau voor Verduurzamen",
        "logo": {
            "filename": "Logo_bureau_verduurzamen.png",
            "alt": "Bureau voor Verduurzamen"
        },
        "description": "U kunt zonder afspraak binnenlopen voor gratis en onafhankelijke ondersteuning voor de isolatiesubsidie Nij Begun. Voor hulp bij het maken van een isolatieplan, inzicht in de kosten en het aanvragen van subsidie.",
        "calendar": [
            {
                "day": "06-01-2027",
                "start": "10:00",
                "end": "12:00",
                "frequency": "once"
           },
            {
                "day": "11-01-2027",
                "start": "13:00",
                "end": "16:00",
                "frequency": "once"
           },
            {
                "day": "20-01-2027",
                "start": "10:00",
                "end": "12:00",
                "frequency": "once"
           },
            {
                "day": "25-01-2027",
                "start": "13:00",
                "end": "16:00",
                "frequency": "once"
           },
            {
                "day": "03-02-2027",
                "start": "10:00",
                "end": "12:00",
                "frequency": "once"
           },
            {
                "day": "08-02-2027",
                "start": "13:00",
                "end": "16:00",
                "frequency": "once"
           }
        ],
        "calendar_summary": "Bureau voor verduurzamen is aanwezig van 10.00 - 12.00 uur op woensdag 6 januari, 20 januari en 3 februari en van 13.00 - 16.00 uur op maandag 11 januari, 25 januari en 8 februari."
    }
];
    // {
    //     "name": "Veendam Beweegt",
    //     "logo": {
    //         "filename": "logo_veendambeweegt.png",
    //         "alt": "Veendam Beweegt"
    //     },
    //     "description": "Veendam Beweegt stimuleert een actieve en gezonde levensstijl voor alle inwoners van Veendam. Wij bieden diverse beweegactiviteiten, ondersteunen verenigingen en sportaccommodaties en organiseren evenementen.",
    //     "calendar": [
    //         {
    //             "day": "wednesday",
    //             "start": "10:00",
    //             "end": "12:00",
    //             "frequency": "odd_weeks"
    //        }
    //     ],
    //     "calendar_summary": "Oneven weken op woensdag van 10:00 tot 12:00 uur."
    // },
    // {
    //     "name": "Workshop Tikkies betalen en maken",
    //     "logo": {
    //         "filename": "logo_bibliotheekveendam.png",
    //         "alt": "Bibliotheek Veendam"
    //     },
    //     "description": "Wat is een Tikkie? Hoe betaal je die? Hoe kun je met een QR code betalen zoals bij een collecte? Hoe kun je zelf een Tikkie maken? Je leert er in deze workshop alles over.",
    //     "calendar": [
    //         {
    //             "day": "22-01-2026",
    //             "start": "14:00",
    //             "end": "16:00",
    //             "frequency": "once"
    //        }
    //     ],
    //     "calendar_summary": "Op donderdag 22 januari van 14:00 tot 16:00 uur."
    // {
    //     "name": "Stichting Leergeld",
    //     "logo": {
    //         "filename": "logo_stleergeld.png",
    //         "alt": "Stichting Leergeld"
    //     },
    //     "description": "Stichting Leergeld biedt waar nodig financiële hulp aan gezinnen. Er kunnen aanvragen worden gedaan voor binnen- of buitenschoolse activiteiten.",
    //     "calendar": [
    //         {
    //             "day": "monday",
    //             "start": "14:00",
    //             "end": "16:00",
    //             "frequency": "first_of_month"
    //         },
    //       {
    //             "day": "wednesday",
    //             "start": "10:00",
    //             "end": "12:00",
    //             "frequency": "second_of_month"
    //         },
    //         {
    //             "day": "monday",
    //             "start": "14:00",
    //             "end": "16:00",
    //             "frequency": "third_of_month"
    //         },
    //          {
    //             "day": "wednesday",
    //             "start": "10:00",
    //             "end": "12:00",
    //             "frequency": "fourth_of_month"
    //         }
    //     ],
    //     "calendar_summary": "Iedere eerste en derde maandag van de maand van 14:00 tot 16:00 uur en tweede en vierde woensdag van de maand van 10:00 tot 12:00 uur."
    // },
    // {
    //     "name": "Jongerenwerk deBasis",        VOORLOPIG NIET
    //     "logo": {
    //         "filename": "logo_debasis.png",
    //         "alt": "deBasis Veendam"
    //     },
    //     "description": "Een plek waar jongeren terecht kunnen met vragen over vrije tijd/activiteiten, werk, school, contact, geld kortom alles wat jongeren bezig kan houden.",
    //     "calendar": [
    //         {
    //             "day": "31-12-2025",
    //             "start": "14:00",
    //             "end": "16:00",
    //             "frequency": "once"
    //        }
    //     ],
    //     "calendar_summary": "Iedere maandag van 14:00 tot 16:00 uur van september t/m juni."
    // },
    // {
    //     "name": "Schuldhulpmaatje",
    //     "logo": {
    //         "filename": "logo_schuldhm.png",
    //         "alt": "SchuldHulpMaatje"
    //     },
    //     "description": "Schuldhulpmaatje pakt samen met jou je geldproblemen aan. Gratis en zonder oordeel.",
    //     "calendar": [
    //         {
    //             "day": "thursday",
    //             "start": "17:30",
    //             "end": "19:00",
    //             "frequency": "odd_weeks"
    //         },
    //         {
    //             "day": "29-01-2026",
    //             "frequency": "except"
    //         },
    //         {
    //             "day": "26-02-2026",
    //             "frequency": "except"
    //         },
    //         {
    //             "day": "26-03-2026",
    //             "frequency": "except"
    //         },
    //         {
    //             "day": "23-04-2026",
    //             "frequency": "except"
    //         }
    //     ],
    //     "calendar_summary": "Vanaf 15 januari 2026 iedere tweede donderdag van de maand van 17:30 tot 19:00 uur."
    // },
    // {
    //     "name": "FNV loopbaancoaching",
    //     "logo": {
    //         "filename": "logo_fnv.png",
    //         "alt": "FNV"
    //     },
    //     "description": "Heb je een vraag over je loopbaan of wil je met een coach praten over je werk? Kom naar de loopbaanadviseurs in de bibliotheek.",
    //     "calendar": [
    //         {
    //             "day": "thursday",
    //             "start": "17:30",
    //             "end": "19:30",
    //             "frequency": "odd_weeks"
    //         }
    //     ],
    //     "calendar_summary": "Oneven weken op donderdag van 17:30 tot 19:30 uur ."
    // }
const highlightableParticipants = participants.filter(
    participant => undefined !== participant.calendar.find(calendar => {
        return calendar.frequency !== "except" && (
            calendar.frequency !== "once"
            || moment(calendar.day, "DD-MM-YYYY").isSameOrAfter(moment(), "day")
        );
    })
);

// const highlightNextParticipantInterval = 1000 * 10; // 10s
const highlightNextParticipantInterval = 1000 * 6; // 6s
const updateItineraryInterval = 1000 * 60 * 60 * 8; // 8h
const dayToWeekday = {
    "monday": 1,
    "tuesday": 2,
    "wednesday": 3,
    "thursday": 4,
    "friday": 5
}

moment.locale("nl");

function setItineraryDateRange() {
    const itineraryDateRange = document.querySelector('[data-itinerary-date-range]');
    const startOfWeek = moment().startOf("week");

    itineraryDateRange.textContent = startOfWeek.format("D MMMM") + " t/m " + startOfWeek.add(3, "days").format("D MMMM");
}

function highlightNextParticipant(participantIdx) {
    setHighlightedParticipant(highlightableParticipants[participantIdx]);

    participantIdx++;

    return (participantIdx >= highlightableParticipants.length) ? 0 : participantIdx;
}

function setHighlightedParticipant(participant) {
    const participantName = document.querySelector('[data-participant-name]');
    const participantLogo = document.querySelector('[data-participant-logo]');
    const participantDescription = document.querySelector('[data-participant-description]');
    const participantCalendarSummary = document.querySelector('[data-participant-calendar-summary]');

    participantName.textContent = participant.name;
    participantLogo.src = `assets/images/${participant.logo.filename}`;
    participantLogo.alt = participant.logo.alt;
    participantDescription.textContent = participant.description;
    participantCalendarSummary.textContent = participant.calendar_summary;
}

function isMorning(time) {
    return moment(time + ":00", "HH:mm:ss").isBefore(moment("12:00:00", "HH:mm"));
}

function isAfternoon(time) {
    return moment(time + ":00", "HH:mm:ss").isSameOrAfter(moment("12:00:00", "HH:mm"));
}

function getParticipantsPlannedForTimeOfDay(applicableParticipants, day, timeOfDayCheck) {
    return applicableParticipants
        .map(participant => {
            const todaysDate = moment().startOf("week")
                .add(dayToWeekday[day] - 1, "day");
            const hasMatchingCalendar = function(calendar) {
                return timeOfDayCheck(calendar.start) && (
                    calendar.day === day || (
                        calendar.frequency === "once" && todaysDate.isSame(moment(calendar.day, "DD-MM-YYYY"), "day")
                    )
                );
            };

            if (!participant.calendar.find(calendar => hasMatchingCalendar(calendar))) {
                return false;
            }

            if (participant.exceptions.find(exception => todaysDate.isSame(moment(exception.day, "DD-MM-YYYY"), "day"))) {
                return false;
            }

            return participant.name;
        })
        .filter(participantName => participantName !== false)
        .join(", ");
}

function isNthWeekdayOfMonth(weekday, n) {
    const firstDayOfMonth = moment().startOf("month");
    const diff = weekday - firstDayOfMonth.isoWeekday();
    const daysToFirstWeekday = diff < 0 ? 7 + diff : diff;

    const nthWeekdayOfMonth = firstDayOfMonth.add(daysToFirstWeekday, "days");
    nthWeekdayOfMonth.add(n - 1, "week");

    return moment().isSame(nthWeekdayOfMonth, "week");
}

function isLastWeekdayOfMonth(weekday) {
    const lastDayOfMonth = moment().endOf("month");
    const diff = lastDayOfMonth.isoWeekday() - weekday;
    const daysToLastWeekday = diff < 0 ? 7 + diff : diff;

    return moment().isSame(lastDayOfMonth.subtract(daysToLastWeekday, "days"), "week");
}

function updateItinerary() {
    const mondayMorning = document.querySelector('[data-itinerary-monday-morning]');
    const mondayAfternoon = document.querySelector('[data-itinerary-monday-afternoon]');
    const tuesdayMorning = document.querySelector('[data-itinerary-tuesday-morning]');
    const tuesdayAfternoon = document.querySelector('[data-itinerary-tuesday-afternoon]');
    const wednesdayMorning = document.querySelector('[data-itinerary-wednesday-morning]');
    const wednesdayAfternoon = document.querySelector('[data-itinerary-wednesday-afternoon]');
    const thursdayMorning = document.querySelector('[data-itinerary-thursday-morning]');
    const thursdayAfternoon = document.querySelector('[data-itinerary-thursday-afternoon]');
    const weekNumber = moment().week();
    const isOddWeek = weekNumber % 2 !== 0;

    const applicableParticipants = participants.map(participant => {
        const applicableCalendars = participant.calendar.filter(calendar =>
            calendar.frequency === "weekly" ||
                (calendar.frequency === "even_weeks" && !isOddWeek) ||
                (calendar.frequency === "odd_weeks" && isOddWeek) ||
                (calendar.frequency === "first_of_month" && isNthWeekdayOfMonth(dayToWeekday[calendar.day], 1)) ||
                (calendar.frequency === "second_of_month" && isNthWeekdayOfMonth(dayToWeekday[calendar.day], 2)) ||
                (calendar.frequency === "third_of_month" && isNthWeekdayOfMonth(dayToWeekday[calendar.day], 3)) ||
                (calendar.frequency === "fourth_of_month" && isNthWeekdayOfMonth(dayToWeekday[calendar.day], 4)) ||
                (calendar.frequency === "last_of_month" && isLastWeekdayOfMonth(dayToWeekday[calendar.day])) ||
                (calendar.frequency === "once" && moment().isSame(moment(calendar.day, "DD-MM-YYYY"), "week"))
        );

        const exceptions = participant.calendar.filter(calendar =>
            calendar.frequency === "except" && moment().isSame(moment(calendar.day, "DD-MM-YYYY"), "week")
        );

        return {
            name: participant.name,
            calendar: applicableCalendars,
            exceptions: exceptions,
        };
    });

    mondayMorning.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "monday", isMorning);
    mondayAfternoon.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "monday", isAfternoon);
    tuesdayMorning.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "tuesday", isMorning);
    tuesdayAfternoon.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "tuesday", isAfternoon);
    wednesdayMorning.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "wednesday", isMorning);
    wednesdayAfternoon.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "wednesday", isAfternoon);
    thursdayMorning.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "thursday", isMorning);
    thursdayAfternoon.textContent = getParticipantsPlannedForTimeOfDay(applicableParticipants, "thursday", isAfternoon);
}

document.addEventListener("DOMContentLoaded", () => {
    setItineraryDateRange();

    let participantIdx = 0;

    participantIdx = highlightNextParticipant(participantIdx);
    setInterval(() => {
        participantIdx = highlightNextParticipant(participantIdx);
    }, highlightNextParticipantInterval);

    updateItinerary();
    setInterval(() => updateItinerary, updateItineraryInterval);
});
