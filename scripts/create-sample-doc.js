const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = require('docx')
const fs = require('fs')
const path = require('path')

// Create a sample legal document with placeholders
const doc = new Document({
  sections: [
    {
      properties: {},
      children: [
        new Paragraph({
          text: 'INVESTMENT AGREEMENT',
          heading: HeadingLevel.TITLE,
          alignment: AlignmentType.CENTER,
          spacing: {
            after: 300,
          },
        }),
        new Paragraph({
          text: 'Post-Money SAFE Agreement',
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'This SAFE (Simple Agreement for Future Equity) is entered into on [Date] between:',
            }),
          ],
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '[CompanyName]',
              bold: true,
            }),
            new TextRun({
              text: ', a [CompanyType] corporation (the "Company"),',
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'And',
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '[InvestorName]',
              bold: true,
            }),
            new TextRun({
              text: ' (the "Investor").',
            }),
          ],
          spacing: {
            after: 300,
          },
        }),
        new Paragraph({
          text: 'WHEREAS, the Company wishes to raise capital and the Investor wishes to invest in the Company.',
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          text: 'NOW, THEREFORE, in consideration of the mutual promises contained herein, the parties agree as follows:',
          spacing: {
            after: 300,
          },
        }),
        new Paragraph({
          text: '1. INVESTMENT AMOUNT',
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 200,
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'The Investor agrees to invest the sum of $[InvestmentAmount] (the "Investment Amount") in the Company.',
            }),
          ],
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          text: '2. VALUATION CAP',
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 200,
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'This SAFE converts into equity at the lower of (a) a pre-money valuation cap of $[ValuationCap] or (b) the price per share paid by investors in a Qualified Financing.',
            }),
          ],
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          text: '3. DISCOUNT RATE',
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 200,
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'In the event of a Qualified Financing, the Investor will receive a discount of [DiscountRate]% off the price per share.',
            }),
          ],
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          text: '4. QUALIFIED FINANCING',
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 200,
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'A Qualified Financing means the first equity financing of the Company after the date hereof in which the Company sells preferred stock shares with aggregate gross proceeds of not less than $[QualifiedFinancingAmount].',
            }),
          ],
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          text: '5. REPRESENTATIONS AND WARRANTIES',
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 200,
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'The Company represents and warrants that:',
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '(a) The Company is duly organized, validly existing and in good standing under the laws of [CompanyJurisdiction];',
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '(b) The Company has full power and authority to enter into this Agreement;',
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '(c) This Agreement constitutes a valid and binding obligation of the Company.',
            }),
          ],
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          text: '6. GOVERNING LAW',
          heading: HeadingLevel.HEADING_2,
          spacing: {
            before: 200,
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'This Agreement shall be governed by and construed in accordance with the laws of [GoverningLawJurisdiction], without regard to its conflict of law principles.',
            }),
          ],
          spacing: {
            after: 300,
          },
        }),
        new Paragraph({
          text: 'IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.',
          spacing: {
            before: 200,
            after: 300,
          },
        }),
        new Paragraph({
          text: 'COMPANY:',
          bold: true,
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '[CompanyName]',
              bold: true,
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'By: [CompanySignatoryName]',
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'Title: [CompanySignatoryTitle]',
            }),
          ],
          spacing: {
            after: 300,
          },
        }),
        new Paragraph({
          text: 'INVESTOR:',
          bold: true,
          spacing: {
            after: 200,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: '[InvestorName]',
              bold: true,
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: 'Signature: [InvestorSignature]',
            }),
          ],
          spacing: {
            after: 100,
          },
        }),
      ],
    },
  ],
})

// Generate the document
Packer.toBuffer(doc).then((buffer) => {
  const outputPath = path.join(__dirname, '..', 'sample-document.docx')
  fs.writeFileSync(outputPath, buffer)
  console.log('✅ Sample document created successfully!')
  console.log(`📄 Location: ${outputPath}`)
  console.log('\n📋 Placeholders in the document:')
  console.log('- Date')
  console.log('- CompanyName')
  console.log('- CompanyType')
  console.log('- InvestorName')
  console.log('- InvestmentAmount')
  console.log('- ValuationCap')
  console.log('- DiscountRate')
  console.log('- QualifiedFinancingAmount')
  console.log('- CompanyJurisdiction')
  console.log('- GoverningLawJurisdiction')
  console.log('- CompanySignatoryName')
  console.log('- CompanySignatoryTitle')
  console.log('- InvestorSignature')
})

