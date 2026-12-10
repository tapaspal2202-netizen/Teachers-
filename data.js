/* Sample content. Replace with your own data or an API response. */
window.EDU_DATA = {
  classes: ["Class 5","Class 6","Class 7","Class 8","Class 9","Class 10"],
  sections: [
    {key:"orders",label:"Orders",note:"Official notices and circulars"},
    {key:"news",label:"News",note:"Latest in education"},
    {key:"worksheets",label:"Worksheets",note:"Practice by subject"},
    {key:"questions",label:"Questions",note:"Previous-year and model papers"},
    {key:"syllabus",label:"Syllabus",note:"Units for each subject"},
    {key:"routine",label:"Routine",note:"Weekly class timetable"},
    {key:"links",label:"Links",note:"Useful websites"}
  ],
  orders:[
    {title:"Winter vacation dates for all schools",ref:"Memo EDU/2026/114",date:"2026-12-02",dept:"School Education Dept.",cls:"",desc:"Winter break begins on 24 December and schools reopen on 4 January."},
    {title:"Revised timing for morning-shift schools",ref:"Memo EDU/2026/109",date:"2026-11-26",dept:"District Inspector of Schools",cls:"",desc:"Morning-shift classes start at 7:00 and end at 11:30 from 1 December."},
    {title:"Annual examination guidelines, Classes 5 to 8",ref:"Circular EDU/2026/101",date:"2026-11-18",dept:"Board of Primary Education",cls:"Class 8",desc:"Exam pattern, marks split and answer-sheet rules for the annual examination."},
    {title:"Scholarship form submission deadline extended",ref:"Notice EDU/2026/097",date:"2026-11-10",dept:"Minority Affairs Cell",cls:"Class 9",desc:"The last date is now 20 December. Submit forms through the school office."}
  ],
  news:[
    {title:"Board announces Madhyamik form fill-up dates",date:"2026-12-07",tag:"Exams",cls:"Class 10",desc:"Students can collect forms from their schools from next week."},
    {title:"Science fair registration opens for district schools",date:"2026-12-05",tag:"Events",cls:"Class 8",desc:"Teams of up to three students can register with a project title."},
    {title:"New reading period added to Class 6 routine",date:"2026-12-03",tag:"Schools",cls:"Class 6",desc:"A 30-minute library period will run twice a week from January."},
    {title:"Free digital textbooks now available online",date:"2026-11-29",tag:"Resources",cls:"",desc:"Textbooks for Classes 5 to 10 can be read on any phone or computer."}
  ],
  worksheets:[
    {title:"Fractions: add and subtract",subject:"Maths",cls:"Class 6",pages:4,desc:"Twenty graded problems with a worked example."},
    {title:"Parts of a plant and their jobs",subject:"Science",cls:"Class 5",pages:3,desc:"Label the diagram and match each part to its function."},
    {title:"Linear equations in one variable",subject:"Maths",cls:"Class 8",pages:5,desc:"Word problems and equation-solving practice."},
    {title:"Bengal in the 19th century",subject:"History",cls:"Class 9",pages:4,desc:"Short answers and a timeline to complete."}
  ],
  questions:[
    {title:"Physical Science model paper",subject:"Science",cls:"Class 10",year:2026,marks:90,desc:"Full paper with marking scheme."},
    {title:"Mathematics half-yearly paper",subject:"Maths",cls:"Class 9",year:2026,marks:80,desc:"Algebra, geometry and mensuration."},
    {title:"English grammar and composition",subject:"English",cls:"Class 7",year:2025,marks:50,desc:"Tenses, letter writing and a short essay."},
    {title:"Bengali annual question paper",subject:"Bengali",cls:"Class 6",year:2025,marks:100,desc:"Reading, grammar and creative writing."}
  ],
  syllabus:[
    {title:"Mathematics",cls:"Class 8",units:["Rational numbers","Linear equations","Quadrilaterals","Mensuration","Data handling"]},
    {title:"Science",cls:"Class 7",units:["Nutrition in plants","Heat","Acids and bases","Motion and time"]},
    {title:"History",cls:"Class 9",units:["French Revolution","Industrial change","Bengal Renaissance"]},
    {title:"English",cls:"Class 6",units:["Prose","Poetry","Grammar","Writing skills"]}
  ],
  routine:[
    {cls:"Class 8",days:[
      ["Mon","Bengali","Maths","English","Science","Games"],
      ["Tue","Maths","History","Bengali","English","Art"],
      ["Wed","Science","Maths","Geography","Bengali","Library"],
      ["Thu","English","Science","Maths","History","Computer"],
      ["Fri","Geography","Bengali","Science","Maths","Assembly"]]},
    {cls:"Class 6",days:[
      ["Mon","English","Maths","Bengali","Science","Art"],
      ["Tue","Bengali","English","Maths","History","Games"],
      ["Wed","Maths","Science","English","Geography","Library"],
      ["Thu","Science","Bengali","Maths","English","Computer"],
      ["Fri","History","Maths","Bengali","Science","Assembly"]]}
  ],
  routineHead:["Day","P1 7:00","P2 7:45","P3 8:30","P4 9:30","P5 10:15"],
  links:[
    {title:"National Scholarship Portal",url:"https://scholarships.gov.in",desc:"Apply for and track central scholarships."},
    {title:"DIKSHA learning platform",url:"https://diksha.gov.in",desc:"Lessons and QR-coded textbook content."},
    {title:"NCERT textbooks",url:"https://ncert.nic.in",desc:"Free textbooks and exemplar problems."},
    {title:"West Bengal Board of Secondary Education",url:"https://wbbse.wb.gov.in",desc:"Board notices and exam information."}
  ]
};
