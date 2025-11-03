"use client";

import { Grid, Column, Card, Text } from "@once-ui-system/core";
import { AnimatedCounter } from "./AnimatedCounter";

export function StatsCards() {
  const stats = [
    { value: 280, suffix: "+", label: "Customers Reactivated", color: "brand" as const },
    { value: 24, suffix: "%", label: "Increase in AOV", color: "accent" as const },
    { value: 156, suffix: "%", label: "Cross-Brand Growth", color: "brand" as const },
    { value: 42, suffix: "%", label: "Activation Rate", color: "accent" as const },
  ];

  return (
    <Column 
      fillWidth 
      paddingY="xl" 
      paddingX="l"
      horizontal="center"
      style={{
        marginTop: "-80px",
        position: "relative",
        zIndex: 2,
      }}
    >
      <Grid 
        columns="2"
        s={{ columns: "1" }}
        fillWidth
        gap="m"
        maxWidth="l"
      >
        {stats.map((stat, index) => (
          <Card
            key={index}
            padding="l"
            radius="l"
            direction="column"
            gap="s"
            background="surface"
            horizontal="center"
            align="center"
            fillWidth
            style={{
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)";
            }}
          >
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              variant="heading-strong-xl"
              onBackground={stat.color === "brand" ? "brand-strong" : "accent-strong"}
            />
            <Text variant="body-default-xs" onBackground="neutral-weak" align="center">
              {stat.label}
            </Text>
          </Card>
        ))}
      </Grid>
    </Column>
  );
}

