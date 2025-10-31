# Testing Guide

## Sample Document

A sample legal document is included for testing the application. Generate it using:

```bash
npm run create-sample
```

This creates `sample-document.docx` in the root directory.

## Sample Document Details

### Document Type
Post-Money SAFE Agreement (Investment Agreement)

### Placeholders Included

The sample document contains 13 placeholders:

1. `[Date]` - Agreement date
2. `[CompanyName]` - Name of the company
3. `[CompanyType]` - Type of company entity (e.g., Delaware)
4. `[InvestorName]` - Name of the investor
5. `[InvestmentAmount]` - Investment amount in dollars
6. `[ValuationCap]` - Valuation cap amount
7. `[DiscountRate]` - Discount percentage
8. `[QualifiedFinancingAmount]` - Minimum qualified financing amount
9. `[CompanyJurisdiction]` - Company's jurisdiction of incorporation
10. `[GoverningLawJurisdiction]` - Jurisdiction for governing law
11. `[CompanySignatoryName]` - Name of company signatory
12. `[CompanySignatoryTitle]` - Title of company signatory
13. `[InvestorSignature]` - Investor signature

## Testing Steps

### 1. Generate Sample Document

```bash
npm run create-sample
```

### 2. Start the Application

```bash
npm run dev
```

### 3. Upload the Sample Document

1. Open http://localhost:3000
2. Drag and drop `sample-document.docx` or click to select it
3. Wait for processing

### 4. Verify Placeholder Detection

- Check that all 13 placeholders are detected
- Review the placeholder list in the UI
- Verify the document preview shows placeholders highlighted

### 5. Test AI Chat

1. Start filling placeholders using the chat interface
2. Try different inputs:
   - Direct answers: "TechStart Inc."
   - Questions: "What should I put here?"
   - Partial information: "Delaware"

3. Verify:
   - AI responds appropriately
   - Placeholders get filled correctly
   - Progress bar updates
   - Preview updates in real-time

### 6. Test Document Download

1. Fill all 13 placeholders
2. Click "Download Completed Document"
3. Open the downloaded file
4. Verify:
   - All placeholders are replaced
   - Formatting is preserved
   - Document is readable

## Example Test Values

Here are some example values you can use for testing:

```
Date: January 15, 2024
CompanyName: TechStart Inc.
CompanyType: Delaware
InvestorName: John Smith
InvestmentAmount: 50000
ValuationCap: 5000000
DiscountRate: 20
QualifiedFinancingAmount: 1000000
CompanyJurisdiction: Delaware
GoverningLawJurisdiction: California
CompanySignatoryName: Jane Doe
CompanySignatoryTitle: CEO
InvestorSignature: John Smith
```

## Expected Behavior

### During Upload
- Loading spinner appears
- Document processes quickly (< 5 seconds)
- Success message or transition to processing view

### During Chat
- AI responds within 2-5 seconds
- Responses are relevant and helpful
- Placeholder fills automatically
- Progress updates immediately

### During Preview
- Unfilled placeholders highlighted in red
- Filled placeholders highlighted in blue
- Real-time updates as you fill placeholders
- Smooth scrolling and readability

### During Download
- Download starts within 2-3 seconds
- File downloads as `filled-document.docx`
- File opens correctly in Word
- All placeholders replaced with values

## Troubleshooting

### Issue: Sample document not generating

**Solution**: Make sure dependencies are installed:
```bash
npm install
```

### Issue: Document upload fails

**Solution**: 
- Ensure file is `.docx` format
- Check file exists in root directory
- Try re-generating: `npm run create-sample`

### Issue: Placeholders not detected

**Solution**: 
- Verify document has placeholders in `[PlaceholderName]` format
- Check browser console for errors
- Try re-uploading the document

### Issue: AI chat not responding

**Solution**:
- Verify `GEMINI_API_KEY` is set in `.env.local`
- Check API key is valid
- Review browser console for errors
- Check network tab for API calls

---

**Ready to test?** Generate the sample document and start testing the full workflow!

