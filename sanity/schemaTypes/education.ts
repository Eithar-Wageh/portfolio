import { defineField, defineType } from "sanity";

export default defineType({
  name: "education",
  title: "Education",
  type: "document",
  fields: [
    defineField({
      name: "institution",
      title: "Institution Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "degree",
      title: "Degree",
      type: "string",
      description: "E.g., 'Full Stack Developer Track'",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "fieldOfStudy",
      title: "Field of Study",
      type: "string",
      description: "E.g., 'Web Development / Frontend Focus'",
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
      description: "Leave blank if currently enrolled",
    }),
    defineField({
      name: "current",
      title: "Currently Enrolled",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      description: "Notable courses, projects, or skills learned",
    }),
    defineField({
      name: "achievements",
      title: "Achievements & Honors",
      type: "array",
      of: [{ type: "string" }],
      description: "Optional awards or recognitions",
    }),
  ],

  preview: {
    select: {
      title: "degree",
      subtitle: "institution",
    },
    prepare({ title, subtitle }) {
      return {
        title,
        subtitle,
        media: null,
      };
    },
  },

  orderings: [
    {
      title: "Newest First",
      name: "dateDesc",
      by: [{ field: "endDate", direction: "desc" }],
    },
  ],
});
