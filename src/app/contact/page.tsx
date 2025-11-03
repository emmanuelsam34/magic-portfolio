import { Column, Heading, Meta, Schema, Text, Button, Row, RevealFx, Card } from "@once-ui-system/core";
import { baseURL, person } from "@/resources";
import styles from "./contact.module.scss";

export async function generateMetadata() {
  return Meta.generate({
    title: `Contact – ${person.name}`,
    description: `Get in touch with ${person.name} to discuss CRM strategies, lifecycle marketing, or collaborations.`,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(`Contact – ${person.name}`)}`,
    path: "/contact",
  });
}

export default function Contact() {
  return (
    <Column maxWidth="m" gap="xl" paddingTop="24" paddingX="l" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={`Contact – ${person.name}`}
        description={`Get in touch with ${person.name} to discuss CRM strategies, lifecycle marketing, or collaborations.`}
        path="/contact"
        image={`/api/og/generate?title=${encodeURIComponent(`Contact – ${person.name}`)}`}
        author={{
          name: person.name,
          url: `${baseURL}/about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      
      <Column gap="l" fillWidth horizontal="center" align="center" className={styles.introSection}>
        <RevealFx translateY="8" delay={0}>
          <Heading align="center" variant="display-strong-m" className={styles.heading}>
            Let's connect
          </Heading>
        </RevealFx>
        
        <RevealFx translateY="8" delay={0.1}>
          <Text 
            align="center" 
            onBackground="neutral-weak" 
            variant="body-default-l"
            className={styles.introText}
            style={{ maxWidth: "700px", textAlign: "center", margin: "0 auto" }}
          >
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
            Whether you're looking to enhance your CRM strategy, build lifecycle marketing programs, or create 
            customer experiences that drive growth, I'd love to hear from you.
          </Text>
        </RevealFx>
      </Column>

      <RevealFx translateY="8" delay={0.2}>
        <Row horizontal="center" gap="m" wrap paddingTop="l" className={styles.buttons}>
          <Button 
            href={`mailto:${person.email}`} 
            variant="primary" 
            size="l"
            prefixIcon="email"
            label="Email Me"
            data-border="rounded"
          />
          <Button 
            href="https://www.linkedin.com/in/anabelhenshaw/" 
            variant="secondary" 
            size="l"
            prefixIcon="linkedin"
            label="Connect on LinkedIn"
            data-border="rounded"
          />
        </Row>
      </RevealFx>

      <RevealFx translateY="8" delay={0.3}>
        <Column gap="l" paddingTop="xl">
          <Heading align="center" variant="heading-strong-l" className={styles.heading}>
            What I can help with
          </Heading>
          
          <Column gap="m" fillWidth>
            <Card padding="l" radius="m" background="surface" direction="column" gap="s">
              <Heading variant="heading-strong-m">CRM Strategy & Implementation</Heading>
              <Text onBackground="neutral-weak" variant="body-default-m">
                Building comprehensive customer relationship management strategies that align with your business goals 
                and customer needs. From segmentation to personalization, I help brands create systems that drive engagement and retention.
              </Text>
            </Card>
            
            <Card padding="l" radius="m" background="surface" direction="column" gap="s">
              <Heading variant="heading-strong-m">Lifecycle Marketing Programs</Heading>
              <Text onBackground="neutral-weak" variant="body-default-m">
                Designing end-to-end customer journey campaigns that reactivate dormant customers, increase lifetime value, 
                and create meaningful touchpoints across every stage of the customer lifecycle.
              </Text>
            </Card>
            
            <Card padding="l" radius="m" background="surface" direction="column" gap="s">
              <Heading variant="heading-strong-m">Cross-Brand Ecosystem Development</Heading>
              <Text onBackground="neutral-weak" variant="body-default-m">
                Creating integrated marketing ecosystems that connect multiple brands and products, enabling seamless 
                customer experiences and unlocking hidden value through strategic cross-selling and activation programs.
              </Text>
            </Card>
            
            <Card padding="l" radius="m" background="surface" direction="column" gap="s">
              <Heading variant="heading-strong-m">Data-Driven Campaign Optimization</Heading>
              <Text onBackground="neutral-weak" variant="body-default-m">
                Using customer insights, behavioral data, and analytics to build campaigns that deliver measurable results. 
                From A/B testing to segmentation strategies, I turn data into actionable marketing initiatives.
              </Text>
            </Card>
          </Column>
        </Column>
      </RevealFx>

      <RevealFx translateY="8" delay={0.4}>
        <Column gap="m" paddingTop="l" horizontal="center" align="center" className={styles.finalTextSection}>
          <Text 
            align="center" 
            onBackground="neutral-weak" 
            variant="body-default-m"
            className={styles.centeredText}
            style={{ maxWidth: "600px", textAlign: "center", margin: "0 auto" }}
          >
            Have a project in mind? Drop me a line and let's explore how we can work together to create something 
            meaningful. I typically respond within 24-48 hours.
          </Text>
        </Column>
      </RevealFx>
    </Column>
  );
}


