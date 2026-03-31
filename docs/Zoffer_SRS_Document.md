# Software Requirements Specification (SRS)

## Project: Zoffer - AI-Powered WhatsApp Accounting Assistant
**Version:** 1.0  
**Date:** March 31, 2026  

---

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to specify the software requirements for **Zoffer**, an AI-powered bookkeeping and accounting assistant that operates entirely via WhatsApp. This SRS outlines the functional and non-functional requirements, target audience, and system features intended to guide the development process.

### 1.2 Document Conventions
- **MUST/SHALL**: Indicates a mandatory requirement.
- **SHOULD**: Indicates a highly desirable, but non-mandatory feature.
- **MAY**: Indicates an optional feature.

### 1.3 Intended Audience
This document is intended for:
- Development and Engineering Teams
- UI/UX Designers
- Product Managers
- Quality Assurance (QA) Testers
- Stakeholders and Investors

### 1.4 Project Scope
Zoffer is designed to automate accounting and bookkeeping tasks for Micro, Small, and Medium Enterprises (MSMEs) in India. The core software reads images of bills and invoices forwarded to a WhatsApp business number, uses Optical Character Recognition (OCR) and Large Language Models (LLMs) to extract relevant data, and seamlessly ingests this data into standard accounting software (e.g., Zoho Books, Tally). It also facilitates payment tracking and dispute resolution via conversational AI.

---

## 2. Overall Description

### 2.1 Product Perspective
Zoffer acts as an intermediary intelligent agent sitting between the user's WhatsApp application and their backend accounting software. It replaces traditional standalone accounting mobile apps by bringing the interface directly into a messaging platform users already use.

### 2.2 User Classes and Characteristics
- **Small Business Owners (MSMEs)**: Non-technical users who want to avoid manual data entry. They frequently use WhatsApp for business communication.
- **Accountants/Chartered Accountants (CAs)**: Professional users managing multiple MSME clients, needing clean, accurate data feeds into their accounting suites.

### 2.3 Operating Environment
- **Frontend / User Interface**: WhatsApp via mobile (iOS/Android), WhatsApp Web.
- **Landing Page / Marketing Portal**: Modern web browsers (Chrome, Safari, Edge, Firefox) on desktop and mobile. Built with React and TailwindCSS.
- **Backend Environment**: Cloud-based infrastructure (AWS/GCP/Azure) capable of hosting NLP/Computer Vision models and API integrations.

---

## 3. System Features (Functional Requirements)

### 3.1 AI Bill Capture \& Extraction
**Description**: The system must extract structured accounting data from unstructured document images.
- **FR_1.1**: The system SHALL accept standard image formats (JPEG, PNG) and PDF files forwarded to the Zoffer WhatsApp number.
- **FR_1.2**: The AI SHALL extract the following data points: Vendor Name, Total Amount, Tax/GST Amount, Invoice Date, and Line Items.
- **FR_1.3**: The system SHALL return a confirmation message to the user summarizing the extracted data within 5 seconds.

### 3.2 Automated Bookkeeping Integration
**Description**: Extracted data must be pushed to accounting ledgers.
- **FR_2.1**: The system SHALL integrate with third-party accounting APIs (e.g., Zoho Books).
- **FR_2.2**: The system SHALL automatically categorize expenses based on past behavior and vendor profiles.

### 3.3 Natural Language Querying
**Description**: Users can ask accounting questions within the chat.
- **FR_3.1**: The system SHALL interpret casual English, Hindi, and "Hinglish" text queries (e.g., "How much do I owe Sharma Ji?").
- **FR_3.2**: The system SHALL retrieve real-time ledger balances and summarize pending payables/receivables for the user.

### 3.4 Smart Dispute Resolution \& Reminders
**Description**: Managing delayed payments automatically.
- **FR_4.1**: The system SHALL identify overdue invoices.
- **FR_4.2**: The system SHALL offer to send polite, automated WhatsApp reminders to clients with pending payments.
- **FR_4.3**: The system SHALL cross-reference past chat history to provide context for payment discrepancies.

---

## 4. User Interface Requirements (Web Portal / Landing Page)

The landing web application serves as the primary acquisition channel.
- **UIR_1**: The website MUST be fully responsive (Mobile-first design).
- **UIR_2**: The website MUST load in under 2 seconds.
- **UIR_3**: The UI SHALL feature a simulated interactive WhatsApp interface to demonstrate the product functionality instantly.
- **UIR_4**: Call-to-Action (CTA) buttons MUST redirect seamlessly to the WhatsApp application via the `wa.me` API protocol.

---

## 5. Non-Functional Requirements

### 5.1 Performance Requirements
- **NFR_1**: AI extraction must attain an accuracy rate of 99% for standard printed invoices.
- **NFR_2**: The system should handle concurrent connections corresponding to at least 10,000 active businesses.

### 5.2 Security and Privacy Requirements
- **SEC_1**: The system SHALL comply with Indian Data Privacy regulations (DPDP Act).
- **SEC_2**: WhatsApp End-to-End Encryption applies to messages in transit; data at rest MUST be encrypted using AES-256.
- **SEC_3**: Zoffer SHALL NOT share or sell financial ledger data to third-party ad networks.

### 5.3 Reliability
- **REL_1**: The backend services SHALL maintain a 99.9% uptime.
- **REL_2**: In case of OCR failure or poor image quality, the system MUST cleanly gracefully fail and ask the user to manually verify or re-upload the document.

---

## 6. Assumptions and Dependencies
- **Dependency 1**: Reliance on Meta's official WhatsApp Business API for message sending/receiving operations.
- **Dependency 2**: Reliance on stable third-party LLM and OCR APIs for unstructured data parsing.
- **Assumption**: Target users possess smartphones with internet connectivity and an active WhatsApp account.
