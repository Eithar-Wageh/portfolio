import { defineField, defineType } from "sanity";

export default defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    defineField({
      name: "firstName",
      title: "First Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "lastName",
      title: "Last Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "headline",
      title: "Professional Headline",
      type: "string",
      description:
        "Frontend Developer with a Full Stack background (PHP – ITI)",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "headlineStaticText",
      title: "Headline Static Text",
      type: "string",
      description: "Static text used before the animated headline",
      placeholder: "I build",
    }),

    defineField({
      name: "shortBio",
      title: "Short Bio",
      type: "text",
      rows: 3,
      description:
        "Short introduction highlighting frontend focus and ITI background",
      validation: (Rule) => Rule.required().max(300),
    }),

    defineField({
      name: "fullBio",
      title: "Full Bio",
      type: "array",
      of: [{ type: "block" }],
      description:
        "Detailed bio including ITI Full Stack PHP track, frontend focus, and self-learning journey",
    }),

    defineField({
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
          description: "Accessible description of the profile image",
        },
      ],
    }),

    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),

    // شيلنا phone لأنه مش ضروري في portfolio
    // شيلنا yearsOfExperience لأن خبرتك project-based

    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "Current location",
      initialValue: "Port Said, Egypt",
    }),

    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      fields: [
        {
          name: "github",
          title: "GitHub",
          type: "url",
        },
        {
          name: "linkedin",
          title: "LinkedIn",
          type: "url",
        },
        {
          name: "website",
          title: "Portfolio Website",
          type: "url",
        },
      ],
    }),

    defineField({
      name: "stats",
      title: "Highlights",
      type: "array",
      description:
        "Key milestones such as ITI training, projects, or learning focus",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "label",
              title: "Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "value",
              title: "Description",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "value",
            },
          },
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: "firstName",
      subtitle: "headline",
      media: "profileImage",
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle,
        media,
      };
    },
  },
});
