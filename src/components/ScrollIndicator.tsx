"use client";

import { Column, Text, RevealFx } from "@once-ui-system/core";

export function ScrollIndicator() {
  return (
    <>
      <RevealFx translateY="8" delay={0.8}>
        <Column
          position="absolute"
          gap="m"
          align="center"
          horizontal="center"
          style={{
            animation: "bounce 2s infinite",
            left: "50%",
            bottom: "-60px",
            transform: "translateX(-50%)",
          }}
        >
          <Text variant="label-default-xs" onBackground="neutral-weak" align="center">
            Scroll to explore
          </Text>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              opacity: 0.9,
            }}
          >
            <div
              style={{
                width: "2px",
                height: "32px",
                background: "var(--neutral-on-background-weak)",
                borderRadius: "2px",
              }}
            />
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: "8px solid var(--neutral-on-background-weak)",
              }}
            />
          </div>
        </Column>
      </RevealFx>
      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }
      `}</style>
    </>
  );
}

