import {
  Heading,
  Text,
  Button,
  Avatar,
  RevealFx,
  Column,
  Badge,
  Row,
  Schema,
  Meta,
  Card,
} from "@once-ui-system/core";
import { home, about, person, baseURL, routes } from "@/resources";
import { Mailchimp } from "@/components";
import { Projects } from "@/components/work/Projects";
import { Posts } from "@/components/blog/Posts";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { StatsCards } from "@/components/StatsCards";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Column maxWidth="l" gap="0" fillWidth>
        {/* Hero Section - Full Screen Impact */}
        <Column 
          fillWidth 
          horizontal="center" 
          vertical="center"
          paddingY="xl"
          paddingX="l"
          gap="xl"
          align="center"
          style={{
            minHeight: "100vh",
            position: "relative",
            overflow: "visible",
            paddingBottom: "80px",
          }}
        >
          <Column 
            horizontal="center" 
            align="center" 
            gap="l"
            fillWidth
            paddingX="l"
            style={{
              width: "100%",
              maxWidth: "1200px",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            {home.featured.display && (
              <RevealFx translateY="4" delay={0}>
                <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
                  <Badge
                    background="brand-alpha-weak"
                    paddingX="16"
                    paddingY="s"
                    onBackground="neutral-strong"
                    textVariant="label-default-s"
                    arrow={false}
                    href={home.featured.href}
                    radius="full"
                  >
                    <Row paddingY="2" gap="s" vertical="center">
                      {home.featured.title}
                    </Row>
                  </Badge>
                </div>
              </RevealFx>
            )}
            
            <RevealFx translateY="8" delay={0.1}>
              <Heading 
                wrap="balance" 
                variant="display-strong-xl" 
                align="center"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  lineHeight: "1.2",
                  textAlign: "center",
                  width: "100%",
                  maxWidth: "100%",
                  whiteSpace: "normal",
                }}
              >
                {home.headline}
              </Heading>
            </RevealFx>
            
            <RevealFx translateY="8" delay={0.2}>
              <Text 
                wrap="balance" 
                onBackground="neutral-weak" 
                variant="heading-default-l"
                align="center"
                paddingX="l"
                style={{ 
                  maxWidth: "100%",
                  width: "100%",
                  textAlign: "center",
                  margin: "0 auto",
                }}
              >
                {home.subline}
              </Text>
            </RevealFx>
            
            <RevealFx translateY="8" delay={0.3}>
              <Row 
                gap="m" 
                wrap 
                horizontal="center" 
                vertical="center" 
                align="center"
                style={{
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <Button
                  data-border="rounded"
                  href={about.path}
                  variant="secondary"
                  size="l"
                  weight="default"
                  arrowIcon
                >
                  <Row gap="s" vertical="center" paddingRight="4">
                    {about.avatar.display && (
                      <Avatar
                        src={person.avatar}
                        size="m"
                      />
                    )}
                    {about.title}
                  </Row>
                </Button>
                <Button
                  data-border="rounded"
                  href="/work"
                  variant="primary"
                  size="l"
                  weight="default"
                  arrowIcon
                >
                  View case studies
                </Button>
              </Row>
            </RevealFx>
          </Column>

          {/* Scroll Indicator */}
          <ScrollIndicator />
        </Column>

        {/* Quick Stats - Floating Cards */}
        <ScrollReveal delay={0}>
          <StatsCards />
        </ScrollReveal>

        {/* Featured Project - Prominent */}
        <ScrollReveal delay={0.1}>
          <Column fillWidth paddingY="xl" paddingX="l" gap="xl">
            <Column maxWidth="l" horizontal="center" gap="m">
              <Heading as="h2" variant="display-strong-s" align="center">
                Featured Case Study
              </Heading>
              <Text variant="body-default-m" onBackground="neutral-weak" align="center" style={{ maxWidth: "600px" }}>
                Real results from real campaigns. See how data-driven empathy transforms customer relationships.
              </Text>
            </Column>
            <Projects range={[1, 1]} />
          </Column>
        </ScrollReveal>

        {/* Impact & Testimonials - Side by Side */}
        <ScrollReveal delay={0.2}>
          <Column 
            fillWidth 
            paddingY="xl" 
            paddingX="l"
            background="surface"
            gap="l"
          >
            <Column maxWidth="l" horizontal="center" gap="m">
              <Heading as="h2" variant="display-strong-s" align="center">
                Impact & Testimonials
              </Heading>
            </Column>
            <Row 
              fillWidth 
              gap="l" 
              s={{ direction: "column" }}
              maxWidth="l"
              horizontal="center"
            >
              <Card
                flex={1}
                padding="xl"
                radius="l"
                direction="column"
                gap="m"
                background="brand-alpha-weak"
                fillWidth
              >
                <Text variant="heading-strong-l" onBackground="brand-strong">
                  Reactivated 280+ customers
                </Text>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  Lifecycle retention campaign for Jollof.com boosted repeat orders by 15% through strategic segmentation and empathetic messaging.
                </Text>
              </Card>
              <Card
                flex={1}
                padding="xl"
                radius="l"
                direction="column"
                gap="m"
                background="accent-alpha-weak"
                fillWidth
              >
                <Text variant="heading-strong-l" onBackground="accent-strong">
                  "She transformed how we think about customer communication"
                </Text>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  Anabel has a rare mix of empathy and execution — she doesn't just plan strategy, she lives it. Her campaigns create authentic connections that drive measurable results.
                </Text>
              </Card>
            </Row>
          </Column>
        </ScrollReveal>

        {/* Latest Insights */}
        {routes["/blog"] && (
          <ScrollReveal delay={0.3}>
            <Column fillWidth paddingY="xl" paddingX="l" gap="xl">
              <Column maxWidth="l" horizontal="center" gap="m">
                <Heading as="h2" variant="display-strong-s" align="center">
                  Latest Insights
                </Heading>
                <Text variant="body-default-m" onBackground="neutral-weak" align="center" style={{ maxWidth: "600px" }}>
                  Thoughts on CRM, lifecycle marketing, and building customer relationships that last.
                </Text>
              </Column>
              <Column fillWidth gap="l" maxWidth="l" horizontal="center">
                <Posts range={[1, 2]} columns="1" />
              </Column>
            </Column>
          </ScrollReveal>
        )}

        {/* More Projects */}
        <ScrollReveal delay={0.4}>
          <Column fillWidth paddingY="xl" paddingX="l" gap="xl">
            <Column maxWidth="l" horizontal="center" gap="m">
              <Heading as="h2" variant="display-strong-s" align="center">
                More Case Studies
              </Heading>
            </Column>
            <Projects range={[2, 3]} />
          </Column>
        </ScrollReveal>

        {/* CTA Section */}
        <ScrollReveal delay={0.5}>
          <Column 
            fillWidth 
            paddingY="xl" 
            paddingX="l"
            gap="l"
            marginTop="xl"
            marginBottom="xl"
          >
            <Card
              fillWidth
              padding="xl"
              radius="l"
              direction="column"
              gap="l"
              background="brand-alpha-weak"
              horizontal="center"
              align="center"
              maxWidth="l"
              style={{
                boxShadow: "0 8px 48px rgba(0,0,0,0.12)",
              }}
            >
              <Heading as="h2" variant="display-strong-m" align="center">
                Let's build better customer experiences together
              </Heading>
              <Text 
                align="center" 
                onBackground="neutral-weak" 
                variant="body-default-l"
                style={{ maxWidth: "500px" }}
              >
                Ready to transform your customer relationships? Let's collaborate and create campaigns that drive growth.
              </Text>
              <Row gap="m" horizontal="center" wrap marginTop="s">
                <Button 
                  href="/contact" 
                  variant="primary" 
                  size="l"
                  label="Get in touch" 
                  suffixIcon="arrowRight"
                  data-border="rounded"
                />
                <Button 
                  href="/work" 
                  variant="secondary" 
                  size="l"
                  label="View all case studies" 
                  suffixIcon="arrowRight"
                  data-border="rounded"
                />
              </Row>
            </Card>
          </Column>
        </ScrollReveal>

        <Mailchimp />
      </Column>
    </>
  );
}