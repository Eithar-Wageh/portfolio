import { defineField, defineType } from "sanity";

export default defineType({
  name: "skill",
  title: "Skills",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Skill Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Frontend", value: "frontend" },
          { title: "Backend", value: "backend" },
          { title: "Database", value: "database" },
          { title: "Tools", value: "tools" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "color",
      title: "Brand Color (Hex)",
      type: "string",
      description: "e.g., #61DAFB for React, #DD0031 for Angular",
    }),
    // اختياري: لو عايزة تضيفي icon SVG أو url
    // defineField({
    //   name: "icon",
    //   title: "Icon (SVG or URL)",
    //   type: "image",
    // }),
  ],
  orderings: [
    {
      title: "Category, then Name",
      name: "categoryName",
      by: [{ field: "category", direction: "asc" }, { field: "name", direction: "asc" }],
    },
  ],
});