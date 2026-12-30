Week - 1: Read Real Code: Data Type Definitions:

1. What shapes of data does it define?
   - User – Stores user details like ID, name, email, and password.
   - Customer – Stores customer information like ID, name, email, and profile image.
   - Invoice – Contains invoice details like customer ID, amount, date, and payment status.
   - Revenue – Stores monthly revenue information.
   - LatestInvoice – Contains details of recently created invoices.
   - CustomerField – Stores basic customer details used in invoice forms.
   - InvoiceForm – Contains the information needed to create or edit an invoice.
   - FormattedCustomersTable – Stores customer information along with formatted invoice amounts.

2. What is optional and what is required?
   I noticed that properties without a ? are required in TypeScript, while properties with a ? are optional.In this file, the defined properties are required because they don't have a ? symbol.

3. What I Learned
   I learned that definitions.ts works like a blueprint for the application's data. It helps us understand what information an object should contain and what type of value should be stored. I also understood how TypeScript helps prevent mistakes by making sure we use the correct data types. Overall, I learned that defining data types makes the code more organized, easier to understand, and less likely to have errors.
