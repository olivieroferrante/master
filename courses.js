/* The list of courses. To add one: put its folder next to the others and add a block here.
   The home page, the search, the sync and the course page all read this file. */
window.COURSES = [
  { id:"solid", folder:"solid", name:"Solid State Physics", short:"Solid State", words:["Solid","State","Physics"],
    art:"lattice", palette:{ground:"#2036E8", on:"#FFFFFF", second:"#93A4FF", third:"#FF8A5C", accent:"#2036E8", accentDark:"#9DADFF", tint:"#EEF0FD", night:"#0B1140", nightCard:"#141C58"},
    globals:{data:"SSP_DATA", drill:"SSP_DRILL", lab:"SSP_LAB", book:"SSP_BOOK"},
    elements:"SSP_ELEMENTS",              // the periodic table: solid/elements.js, drawn by core/elements.js
    plainText:true,                       // data.js holds plain text, not HTML
    exam:"2 hours, 6 questions, out of 27",
    keys:{progress:"ssp-trainer-v1", sync:"ssp-sync-v1", exam:"ssp-exam-v1"},
    gist:{file:"ssp-progress.json", desc:"Solid State Trainer progress (synced by the app, do not edit)"} },

  { id:"semi", folder:"semi", name:"Semiconductor Photonics", short:"Semiconductors", words:["Semi\u00ADconductor","Photonics"],
    art:"mode", palette:{ground:"#006B52", on:"#FFFFFF", second:"#7CE0B4", third:"#FFE45C", accent:"#006B52", accentDark:"#7CE0B4", tint:"#EAF4F0", night:"#04231B", nightCard:"#0B372C"},
    globals:{data:"SSP_DATA", drill:"SSP_DRILL", lab:"SSP_LAB", book:"SSP_BOOK", exer:"SPT_EXER"},
    exam:"1 h 30, 2 exercises, out of 30",
    keys:{progress:"spt-trainer-v1", sync:"spt-sync-v1", exam:"spt-exam-v1"},
    gist:{file:"spt-progress.json", desc:"Photonics Trainer progress (synced by the app, do not edit)"} },

  { id:"radio", folder:"radio", name:"Photonics and Radiometry", short:"Radiometry", words:["Photonics","and","Radio\u00ADmetry"],
    art:"lambert", palette:{ground:"#FFB000", on:"#231300", second:"#F2541B", third:"#FFF3D6", accent:"#8F4B00", accentDark:"#FFC24A", tint:"#FCF3DF", night:"#2A1700", nightCard:"#402505"},
    globals:{data:"PRT_DATA", drill:"PRT_DRILL", lab:"PRT_LAB", book:"PRT_BOOK", exer:"PRT_EXER"},
    bookPages:"pages",                    // the study book is made of page images, packed one file per chapter
    extra:{file:"electronics.js", global:"PRT_ELEC", name:"Electronics from zero", desc:"An extra section, from Ohm's law to the lock-in"},   // a second book in its own section, outside the exam statistics
    exam:"1 exercise and 1 theory question, out of 30",
    // things to do, day by day: [day, text, page of the course]. They appear in To do, where they can be ticked, moved and changed.
    // Add new lines only at the end: the ticks are saved under the position in the list.
    todo:[
      ["2027-01-01","Exercises B, lenses and images: start, with chapters 1 and 3 for the theory","book/xB"],
      ["2027-01-01","Evening: 20 minutes of formulas by heart, one theory question in writing","bank"],
      ["2027-01-02","Finish Exercises B, then redo 2 or 3 without looking at the solution","book/xB"],
      ["2027-01-02","Chapter 4: only the electronics you need for the detectors","book/s4"],
      ["2027-01-02","Evening: 20 minutes of formulas by heart, one theory question in writing","bank"],
      ["2027-01-03","Chapter 5: responsivity and NEP","book/s5"],
      ["2027-01-03","Chapter 6: shot noise and thermal noise","book/s6"],
      ["2027-01-03","Exercises C: the ones on noise, 2 or 3 without looking at the solution","book/xC"],
      ["2027-01-03","Evening: 20 minutes of formulas by heart, one theory question in writing","bank"],
      ["2027-01-04","Chapter 9: junction photodiodes","book/s9"],
      ["2027-01-04","Chapter 10: APDs (coherent detection only if there is time)","book/s10"],
      ["2027-01-04","Exercises C: photodiodes and APDs, 2 or 3 without looking at the solution","book/xC"],
      ["2027-01-04","Evening: 20 minutes of formulas by heart, one theory question in writing","bank"],
      ["2027-01-05","Chapter 8: photocathodes, NEA and photomultipliers","book/s8"],
      ["2027-01-05","Finish Exercises C, mixed","book/xC"],
      ["2027-01-05","Check: find the SNR of a photodiode and of an APD alone. If it does not work, take half a day from part E","exer"],
      ["2027-01-06","Chapter 7: thermal and pyroelectric detectors","book/s7"],
      ["2027-01-06","Exercises D, 2 or 3 without looking at the solution","book/xD"],
      ["2027-01-06","Evening: 20 minutes of formulas by heart, one theory question in writing","bank"],
      ["2027-01-07","Chapter 11: the MOS capacitor","book/s11"],
      ["2027-01-07","Exercises E: the ones on the MOS capacitor","book/xE"],
      ["2027-01-07","Evening: 20 minutes of formulas by heart, one theory question in writing","bank"],
      ["2027-01-08","Chapter 12: CCD and CMOS image sensors","book/s12"],
      ["2027-01-08","Finish Exercises E","book/xE"],
      ["2027-01-08","Evening: 20 minutes of formulas by heart, one theory question in writing","bank"],
      ["2027-01-09","Exam simulation with the timer","exam"],
      ["2027-01-09","Go over the mistakes of the simulation","review"],
      ["2027-01-10","Second exam simulation with the timer","exam"],
      ["2027-01-10","Theory questions, answered out loud","bank"],
      ["2027-01-10","All the formulas by heart","formulas"]
    ],
    keys:{progress:"prt-trainer-v1", sync:"prt-sync-v1", exam:"prt-exam-v1"},
    gist:{file:"prt-progress.json", desc:"Radiometry Trainer progress (synced by the app, do not edit)"} }
];
