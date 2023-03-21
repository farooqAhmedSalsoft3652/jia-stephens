import { images } from "../../../../../Assets/Index";


//     {
//       id: "1",
//       status: true,
//       image: "./images/male1.jpg",
//       parentName: "John Doe",
//       username: "john.doe",
//       email: "john@email.com",
//       phone: "+1-123-456-789",
//       registered: "08/10/2022",
//       age: "25",
//       location: "Abc address",
//       about:
//         "Lorem Ipsum is simply dummy text of printing & typesetting industry of printing & typesetting industry.",
//       interest: ["Swimming", "Movies", "Nightout"],
//       action: true,
//     },
//     {
//       id: "2",
//       status: true,
//       image: "./images/male2.jpg",
//       parentName: "Mark Jason",
//       username: "mark.jason",
//       email: "mark@email.com",
//       phone: "+1-321-666-789",
//       registered: "02/10/2022",
//       age: "24",
//       location: "Xyz address",
//       about:
//         "Lorem Ipsum is simply dummy text of printing & typesetting industry of printing.",
//       interest: ["Reading", "Movies", "Painting"],
//       action: true,
//     },
//     {
//       id: "3",
//       status: false,
//       image: "./images/male3.jpg",
//       parentName: "Mike Roy",
//       username: "mike.roy",
//       email: "mikeroy@email.com",
//       phone: "+1-525-864-125",
//       registered: "26/09/2022",
//       age: "27",
//       location: "Abc street address",
//       about:
//         "simply dummy text of printing & typesetting industry of printing & typesetting industry.",
//       interest: ["Football", "Rafting", "Nightout"],
//     },
//     {
//       id: "4",
//       status: true,
//       image: "./images/male4.jpg",
//       parentName: "Will Byers",
//       username: "byers.will",
//       email: "will@email.com",
//       phone: "+1-985-999-625",
//       registered: "22/09/2022",
//       age: "19",
//       location: "Xyz address",
//       about:
//         "Lorem Ipsum is simply dummy text of printing & typesetting industry of printing & typesetting industry.",
//       interest: ["Painting", "Writing", "Gaming"],
//     },
//     {
//       id: "5",
//       status: false,
//       image: "./images/male2.jpg",
//       parentName: "Isidro Haris",
//       username: "isidro",
//       email: "isidro@email.com",
//       phone: "+1-206-396-1973",
//       registered: "22/09/2022",
//       age: "31",
//       location: "Abc address",
//       about:
//         "Lorem Ipsum is text of printing & typesetting industry of printing & typesetting industry.",
//       interest: ["Shooting", "Baseball", "Boxing"],
//     },

//   ];
export const dashActiviteData = [
  {
    id: "1",
    course: "Course A",
    childName: "John Doe",
    tutor: "Tutor A",
    activityTitle: "Assignment",
    guideFile: "Question File",
    submissionDeadline: "12/12/2022",
    submissionStatus: "Submitted",
    deadlineStatus: "exceeded",
    action:"download"
  },
  {
    id: "2",
    course: "Course A",
    childName: "John Doe",
    tutor: "Tutor A",
    activityTitle: "Assignment",
    guideFile: "Question File",
    submissionDeadline: "12/12/2022",
    submissionStatus: "Submitted",
    deadlineStatus: "exceeded",
    action:"resubmit"
  },
  {
    id: "3",
    course: "Course A",
    childName: "John Doe",
    tutor: "Tutor A",
    activityTitle: "Assignment",
    guideFile: "Question File",
    submissionDeadline: "12/12/2022",
    submissionStatus: "Submitted",
    deadlineStatus: "exceeded",
    action:"Download"
  },
  {
    id: "4",
    course: "Course A",
    childName: "John Doe",
    tutor: "Tutor A",
    activityTitle: "Assignment",
    guideFile: "Question File",
    submissionDeadline: "12/12/2022",
    submissionStatus: "Submitted",
    deadlineStatus: "notexceeded",
    action:"Download"
  },
  {
    id: "5",
    course: "Course A",
    childName: "John Doe",
    tutor: "Tutor A",
    activityTitle: "Assignment",
    guideFile: "Question File",
    submissionDeadline: "12/12/2022",
    submissionStatus: "Submitted",
    deadlineStatus: "notexceeded",
    action:"Download"
  },

  
]; 

  export const dashAttenData = [
    {
      id: "1",
      courseTitle: "Arts & Crafts",
      childName: "Henry",
      tutorName: "Tutor A",
      date: "mm/dd/yyyy",
      status: "present",
    },
    {
      id: "2",
      courseTitle: "Arts & Crafts",
      childName: "John",
      tutorName: "Tutor A",
      date: "mm/dd/yyyy",
      status: "present",
    },
    {
      id: "3",
      courseTitle: "Arts & Crafts",
      childName: "Mark",
      tutorName: "Tutor A",
      date: "mm/dd/yyyy",
      status: "absent",
    },
    {
      id: "4",
      courseTitle: "Arts & Crafts",
      childName: "Rossy",
      tutorName: "Tutor A",
      date: "mm/dd/yyyy",
      status: "present",
    },
    {
      id: "5",
      courseTitle: "Arts & Crafts",
      childName: "Henry",
      tutorName: "Tutor A",
      date: "mm/dd/yyyy",
      status: "absent",
    }

    
  ];

  export const dashIncidentRepo = [
    {
      id: "1",
      courseTitle: "Arts & Crafts",
      tutorName: "Tutor A",
      childName: "Henry",
      date:"12/12/2022",
      reportedOn:"12/20/2022",
      reportDetails: "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam Voluptua.",

      uploadedMedia: [
        {
          id: 1,
          upload: images.featured1,
        },
        {
          id: 2,
          upload: images.featured2,
        },
        {
          id: 3,
          upload: images.featured3,
        },
      ]
    },
    {
      id: "2",
      courseTitle: "Arts & Crafts",
      tutorName: "Tutor D",
      childName: "Henry",
      date: "12/12/2022",
    },
    {
      id: "3",
      courseTitle: "Arts & Crafts",
      tutorName: "Tutor B",
      childName: "Mark",
      date: "12/12/2022",
    },
    {
      id: "4",
      courseTitle: "Arts & Crafts",
      tutorName: "Tutor C",
      childName: "Carson",
      date: "12/12/2022",
    },
    {
      id: "5",
      courseTitle: "Arts & Crafts",
      tutorName: "Tutor D",
      childName: "Raina",
      date: "12/12/2022",
    }

    
  ];


  export const noticesData = [
    {
      id: "1",
      status: true,
      title: "Announcement 1",
      tutorImage: images.avatarImage,
      startDate: "12 Feb, 2022",
      endDate: "30 Feb, 2022",
      publishedOn: "12 Feb, 2022",
      publishedBy: "Tutor A",
      tutorName:"Tutor Mark",
      text: "lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet. lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet."

    },
    {
      id: "2",
      status: true,
      title: "Announcement 2",
      tutorImage: images.avatarImage,
      startDate: "12 Feb, 2022",
      endDate: "30 Feb, 2022",
      publishedOn: "12 Feb, 2022",
      publishedBy: "Tutor A",
      tutorName:"Tutor Alix",
      text: "lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet. lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet."
    },
    {
      id: "3",
      status: true,
      title: "Announcement 3",
      tutorImage: images.avatarImage,
      startDate: "12 Feb, 2022",
      endDate: "30 Feb, 2022",
      publishedOn: "12 Feb, 2022",
      publishedBy: "Tutor A",
      tutorName:"Tutor Adam",
      text: "lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet. lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet."
    },
    {
      id: "4",
      status: true,
      title: "Announcement 4",
      tutorImage: images.avatarImage,
      startDate: "12 Feb, 2022",
      endDate: "30 Feb, 2022",
      publishedOn: "12 Feb, 2022",
      publishedBy: "Tutor A",
      tutorName:"Tutor Jonny",
      text: "lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet. lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet."
    },
    {
      id: "5",
      status: true,
      title: "Announcement 5",
      tutorImage: images.avatarImage,
      startDate: "12 Feb, 2022",
      endDate: "30 Feb, 2022",
      publishedOn: "12 Feb, 2022",
      publishedBy: "Tutor A",
      tutorName:"Tutor Max",
      text: "lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet. lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. at vero eos et accusam et justo duo dolores et ea rebum. stet clita kasd gubergren, no sea takimata sanctus est lorem ipsum dolor sit amet."
    },
  ];  
 