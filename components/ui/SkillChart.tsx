"use client";

interface Skill {
  name: string | null;
  category: string | null;
  color: string | null;
}

interface SkillsChartProps {
  skills: Skill[];
}

export function SkillChart({ skills }: SkillsChartProps) {
  if (!skills || skills.length === 0) return null;

  // Group skills by category
  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || "other";
    if (!acc.has(category)) {
      acc.set(category, []);
    }
    acc.get(category)!.push(skill);
    return acc;
  }, new Map<string, Skill[]>());

  // Desired category order (Frontend first!)
  const categoryOrder = [
    "frontend",
    "tools",
    "APIs",
    "Authentication",
    "other",
    "backend",
    "database",
  ];

  // Sort categories according to the order above
  const sortedCategories = Array.from(groupedSkills.keys()).sort((a, b) => {
    const indexA = categoryOrder.indexOf(a);
    const indexB = categoryOrder.indexOf(b);
    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return a.localeCompare(b);
  });

  // Function to determine if background is dark → choose text color
  const getTextColor = (hexColor: string): string => {
    const color = hexColor.replace("#", "");
    const r = parseInt(color.substr(0, 2), 16);
    const g = parseInt(color.substr(2, 2), 16);
    const b = parseInt(color.substr(4, 2), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.5 ? "#ffffff" : "#000000"; // dark bg → white text, light bg → black text
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {sortedCategories.map((category) => {
        const categorySkills = groupedSkills.get(category)!;
        if (!categorySkills || categorySkills.length === 0) return null;

        const displayLabel =
          category === "APIs"
            ? "APIs"
            : category.charAt(0).toUpperCase() + category.slice(1);

        return (
          <div
            key={category}
            className="group rounded-xl border bg-card overflow-hidden transition-all hover:shadow-lg hover:border-primary/50"
          >
            {/* Category Header */}
            <div className="border-b bg-muted/50 px-4 py-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{displayLabel}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {categorySkills.length}
                </span>
              </div>
            </div>

            {/* Skills Badges */}
            <div className="p-6">
              <div className="flex flex-wrap gap-3">
                {categorySkills.map((skill) => {
                  const bgColor = skill.color || "hsl(var(--muted))";
                  const textColor = getTextColor(bgColor);

                  return (
                    <div
                      key={skill.name}
                      className="px-4 py-2 rounded-full font-medium text-sm transition-all hover:scale-105 hover:shadow-md"
                      style={{
                        backgroundColor: bgColor,
                        color: textColor,
                      }}
                    >
                      {skill.name}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}