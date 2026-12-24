import type { TopicId, TopicPage } from './topics.ts';

export const TOPICS_EN: Partial<Record<TopicId, TopicPage>> = {
  pos: {
    slug: 'pos-software',
    link: 'POS software',
    title: 'POS software in Cameroon that works offline | EINORT',
    description:
      'Point of sale software for shops in Cameroon: sell without internet, print receipts, take several payment methods and close the till each day.',
    h1: 'POS software for shops in Cameroon',
    lead: 'EINORT ERP turns a computer, tablet or phone into a point of sale. The cashier sells, the receipt prints, the stock goes down, and the owner sees the day’s sales.',
    sections: [
      {
        h: 'A POS system that keeps selling when the network drops',
        p: [
          'In many shops the internet drops during the day, and an online-only till stops with it. That is the first test for a POS system in Cameroon. EINORT ERP is an offline POS: on a registered till device, the cashier goes on selling and printing receipts without a connection.',
          'Sales wait on the device. When the network returns, each one is sent once, with no duplicates, and the stock is updated. The manager sees any sale that needs a second look. This is what to check in any offline POS software: not only whether it sells offline, but what happens to those sales afterwards.',
        ],
      },
      {
        h: 'What the cashier does at the point of sale',
        list: [
          'Find an item by name or code, or scan its barcode with a reader.',
          'Take payment in cash, Mobile Money or another method you set up, or in several methods on one sale.',
          'Sell on credit to a customer who has a credit limit.',
          'Print the receipt on a 58 or 80 mm printer, or give it as a PDF.',
          'Record returns and refunds against the original sale.',
          'Ask a manager to approve a discount above the cashier’s limit.',
        ],
      },
      {
        h: 'A POS app for the counter and the phone',
        p: [
          'There is nothing to buy from us but the subscription. The POS app opens in the browser of the computer, tablet or phone you already have. On a phone it works as a mobile POS: search, catalogue with prices and stock, cart and payment, on one small screen.',
          'Barcode software is part of it. Each item can carry up to ten barcodes, and variants such as size or colour have their own.',
        ],
      },
      {
        h: 'Close the till and know what is missing',
        p: [
          'Cash register software should answer one question every evening: is the money right? The cashier opens a session with the starting cash and counts the drawer at the end. EINORT ERP compares the count with what was sold, refunded and paid out, and shows the difference on the Z report.',
        ],
        steps: [
          'Open the till with the cash that is in the drawer.',
          'Sell during the day, online or offline.',
          'Count the cash and close the session.',
          'The manager reviews the Z report and any difference.',
        ],
      },
      {
        h: 'Sales management software for the owner',
        p: [
          'A point of sale system is also where your figures come from. Follow sales, margins, discounts, returns and credit by period and by shop, and export them to CSV or PDF. Because stock, customers and expenses live in the same point of sale software, nobody types the day’s sales twice.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is a POS?',
        a: 'POS means point of sale: the place, and the software, where a sale is made and paid. A POS system records what was sold, how it was paid and by whom.',
      },
      {
        q: 'Which equipment do I need?',
        a: 'A computer, tablet or phone with a recent browser. A receipt printer (58 or 80 mm) and a barcode reader are useful, not required.',
      },
      {
        q: 'Does the POS system work without internet in Cameroon?',
        a: 'Yes, on a registered till device, after signing in on it once online. It works offline for the period set in your settings.',
      },
      {
        q: 'Can each cashier have their own access?',
        a: 'Yes. Each person has their own sign-in, and the owner chooses what each role may do and the discount it may give.',
      },
    ],
  },
  stock: {
    slug: 'inventory-management-software',
    link: 'Inventory management software',
    title: 'Inventory management software in Cameroon | EINORT',
    description:
      'Inventory management software for shops in Cameroon: receive goods, count stock, get low-stock alerts and know the value of your inventory.',
    h1: 'Inventory management software that follows every item',
    lead: 'Know what you have, where it is and what it is worth. EINORT ERP updates your inventory with each sale, delivery, return and count.',
    sections: [
      {
        h: 'Why a notebook or a spreadsheet stops working',
        p: [
          'A notebook shows what you wrote down, not what is on the shelf. With two people selling, it is wrong by noon. An inventory management system changes the quantity at the moment of the sale, so the figure on the screen is the figure to trust.',
          'It also keeps the reason. Each stock movement shows its type, its date, its quantity and who made it, so a missing carton leads to a question you can answer.',
        ],
      },
      {
        h: 'What the inventory software records',
        list: [
          'Goods received from a supplier, with their cost and the delivery note number.',
          'Sales and customer returns, taken from the till without typing.',
          'Adjustments for damage, loss or internal use, each with a reason.',
          'Stock counts, with the difference between the screen and the shelf.',
          'Quantities for each shop, if you run more than one.',
        ],
      },
      {
        h: 'Low-stock alerts before the shelf is empty',
        p: [
          'Give each item a reorder level. When it falls to that level, it appears in the list of items to restock, and an alert can reach your phone. Good stock control software saves sales you would never have known you lost.',
          'On the Business and Professional plans, the purchasing module goes further and suggests what to order and from which supplier.',
        ],
      },
      {
        h: 'Count your stock without closing the shop',
        steps: [
          'Start a stock count for the shop.',
          'Staff count the shelves and enter the quantities.',
          'The system shows the differences.',
          'Another person approves them, and the stock is corrected.',
        ],
        end: [
          'The person who counts cannot approve their own count. That simple rule protects both the business and the stock manager.',
        ],
      },
      {
        h: 'What your stock is worth',
        p: [
          'Stock is money on a shelf. EINORT ERP keeps the value of each item at its weighted average cost: when you buy the same rice at two prices, the cost is averaged by quantity. You see the value of the whole stock, and the margin on what you sell.',
        ],
      },
      {
        h: 'Sales and inventory software in one app',
        p: [
          'Many businesses buy a till, then look for an inventory system to connect to it. Here the two are one product: sales and inventory software, with customers, expenses and reports. The same inventory app opens on the shop computer and on your phone.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is inventory management?',
        a: 'It is following what comes in, what goes out and what remains, so that you buy the right quantity at the right time. Stock management means the same thing.',
      },
      {
        q: 'Can I import the products I already have?',
        a: 'Yes. Products and opening stock can be imported from a CSV file, which any spreadsheet can save. Rows with a mistake are listed so you can correct them.',
      },
      {
        q: 'Is there a limit on the number of products?',
        a: 'No. Every plan has unlimited products.',
      },
      {
        q: 'Is this stock management software suitable for several shops?',
        a: 'Yes. The Business plan covers two shops and the Professional plan five, each with its own quantities. It is one stock management system for all of them.',
      },
    ],
  },
  accounting: {
    slug: 'accounting-software',
    link: 'Accounting software',
    title: 'Accounting software in Cameroon, SYSCOHADA | EINORT',
    description:
      'SYSCOHADA accounting software for Cameroon: automatic entries from sales and purchases, general ledger, VAT, bank reconciliation and balance sheet.',
    h1: 'Accounting software built on the SYSCOHADA chart',
    lead: 'Sales, purchases and expenses become journal entries as they happen. Your accountant checks the books instead of typing them.',
    sections: [
      {
        h: 'The accounting system writes the entries',
        p: [
          'In most small businesses, bookkeeping happens after the fact: a box of receipts goes to the accountant, who types everything again. In EINORT ERP the sale is made at the till, and its entry is posted in the books. The same goes for supplier bills, expenses, payments and stock.',
          'That is the advantage of ERP accounting software over a separate accounting app: the figures come from the operation itself, and each entry leads back to the document behind it.',
        ],
      },
      {
        h: 'SYSCOHADA accounting software for Cameroon',
        p: [
          'Cameroon belongs to OHADA, whose member states share one accounting framework, SYSCOHADA. EINORT ERP starts with a SYSCOHADA chart of accounts for a trading business, which your accountant can extend, and presents the balance sheet and the income statement by its classes.',
          'We do not replace the accountant. The app asks for the chart to be checked by one before the books are relied on.',
        ],
      },
      {
        h: 'What it covers',
        list: [
          'General ledger, trial balance and journals.',
          'Balance sheet, income statement and cash flow statement.',
          'Customer invoices and supplier bills, with ageing of what is owed.',
          'VAT collected and deducted, VAT returns and a tax summary.',
          'Bank reconciliation, with statements imported from CSV.',
          'Fixed assets and their depreciation.',
          'Foreign currency, with exchange rates and revaluation.',
          'Year-end closing.',
        ],
      },
      {
        h: 'Budgets and expenses under control',
        p: [
          'Expense management software only helps if spending is approved before the money leaves. Staff record an expense, someone with the right to do so approves it, and it is paid from a known money account: cash, Mobile Money or bank.',
          'With the budget software, you set an amount per account and period, have the budget approved, and compare it with what was really spent.',
        ],
      },
      {
        h: 'Reports a bank or a partner can read',
        p: [
          'As financial management software, its job is to give the same answer to everyone. Export the financial statements to PDF, Excel or CSV for your bank, your partner or your tax adviser.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it a small business accounting software or one for large companies?',
        a: 'It is made for small and medium businesses. The Business plan covers five users and two shops, the Professional plan fifteen users and five shops.',
      },
      {
        q: 'Do I need to know accounting to use it?',
        a: 'Not to sell, buy or record an expense: the entries are written for you. Closing a period and checking the books remain an accountant’s work, and your accountant can have their own access.',
      },
      {
        q: 'My business is not registered for VAT. Can I use it?',
        a: 'Yes. VAT is off by default and applies only if you turn it on.',
      },
      {
        q: 'What is OHADA accounting?',
        a: 'It is the accounting law and chart of accounts shared by the member states of OHADA, the organisation for the harmonisation of business law in Africa. Its accounting framework is called SYSCOHADA.',
      },
    ],
  },
  purchasing: {
    slug: 'purchasing-software',
    link: 'Purchasing software',
    title: 'Purchasing software for businesses in Cameroon | EINORT',
    description:
      'Purchasing software for Cameroon: compare supplier quotes, approve purchase orders, receive goods and pay only for what was delivered.',
    h1: 'Purchasing software, from the request to the payment',
    lead: 'Order what you need, at the agreed price, and pay only for what was delivered. EINORT ERP links each purchase to the stock and to the accounts.',
    sections: [
      {
        h: 'Where money is lost in purchasing',
        p: [
          'Most losses in buying are quiet: a price that rose without anyone noticing, a carton billed but never delivered, the same invoice paid twice. Purchase management software removes them by comparing three documents that usually sit in three different places.',
        ],
        table: {
          head: ['Document', 'What it says', 'What the system checks'],
          rows: [
            ['Purchase order', 'What you agreed to buy, and the price', 'Was it approved?'],
            ['Goods receipt', 'What really arrived', 'Is anything missing or refused?'],
            ['Supplier bill', 'What the supplier asks you to pay', 'Does it match the first two?'],
          ],
        },
      },
      {
        h: 'The steps in the procurement software',
        steps: [
          'Someone asks for goods, or the restocking page suggests them from the reorder levels.',
          'You ask several suppliers for a quote and compare the prices side by side.',
          'A purchase order is prepared and approved, then printed or saved as a PDF for the supplier.',
          'The stock manager records what arrived. Only accepted goods enter the stock.',
          'The supplier’s bill is matched with the order and the receipt, then approved by someone else.',
          'You pay it from cash, Mobile Money or bank, in one or several payments.',
        ],
        end: [
          'Each step is optional where your business allows it. A small shop can order without a request.',
        ],
      },
      {
        h: 'Purchase order software with limits',
        p: [
          'Each role has a purchase limit. An order above it waits for someone with a higher one, and nobody approves what they asked for themselves, except the owner. Your purchase order software then works for you when you are not in the shop.',
        ],
      },
      {
        h: 'A vendor management system in the same place',
        list: [
          'Each supplier’s details, payment terms and history.',
          'Price lists per supplier, with the old prices kept.',
          'What you owe each supplier, and what is overdue.',
          'Goods returned and the credit you are waiting for.',
          'Purchasing reports to export to CSV or PDF.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is a purchase order?',
        a: 'It is the document a buyer sends to a supplier to order goods: items, quantities, prices, date and place of delivery. Once the supplier accepts it, both sides know what was agreed.',
      },
      {
        q: 'Can I record a supplier bill without an order?',
        a: 'Yes. A bill can be entered on its own, for example for goods bought directly at the market.',
      },
      {
        q: 'Does a purchase order change my stock?',
        a: 'No. Only the goods you receive and accept do.',
      },
    ],
  },
  invoicing: {
    slug: 'invoicing-software',
    link: 'Invoicing software',
    title: 'Invoicing and customer credit software | EINORT ERP',
    description:
      'Invoicing software for Cameroon: customer invoices in PDF, payments, credit limits, payment plans and a clear view of who owes you money.',
    h1: 'Invoicing software that also gets you paid',
    lead: 'Prepare the invoice, record each payment and see who still owes you. EINORT ERP follows customer credit from the sale to the last franc.',
    sections: [
      {
        h: 'From the invoice to the payment',
        steps: [
          'Choose the customer and add the lines.',
          'Check the draft, then post it. The invoice gets its number.',
          'Print it or send the PDF.',
          'Record each payment. The invoice shows what is still due.',
        ],
        end: [
          'A posted invoice cannot be changed quietly. A mistake is corrected with a credit note, so your records and your customer’s stay in agreement. That is what separates invoice software from a text document with a logo.',
        ],
      },
      {
        h: 'Credit management software for shops that sell on trust',
        p: [
          'Credit keeps good customers and sinks careless shops. Give each customer a credit limit: the till refuses a credit sale that would go over it. The rest of the work is remembering, and the software does it.',
        ],
        list: [
          'A payment plan with one due date or several parts.',
          'A list of payments to collect, with those due and those late.',
          'Notes on each follow-up: what the customer promised, and when.',
          'Repayments recorded, and taken off what the customer owes.',
          'An alert when a payment is due.',
        ],
      },
      {
        h: 'Know who owes what',
        p: [
          'As debt management software, it sorts what you are owed by age: not yet due, a month late, two months late and more. A debt of ten days needs a message; a debt of ninety days needs a visit. Statements show a customer each invoice and payment.',
        ],
      },
      {
        h: 'Customer management software, without the notebook',
        p: [
          'Each customer has one page with their contact details, purchases, limit, balance and payments. You can import the customers you already have from a CSV file.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is customer credit in every plan?',
        a: 'Yes. Customers, credit sales, limits, payment plans, statements and repayments are in every plan. Customer invoices and the ageing of debts are part of the accounting module, on the Business and Professional plans.',
      },
      {
        q: 'What is the difference between a receipt and an invoice?',
        a: 'A receipt proves that a sale was paid. An invoice asks for payment, usually by a due date, and names the customer.',
      },
      {
        q: 'Can this billing software handle VAT?',
        a: 'Yes, if your business is registered for it. VAT is off by default.',
      },
    ],
  },
  shops: {
    slug: 'shop-management-software',
    link: 'Shop and supermarket software',
    title: 'Shop and supermarket management software | EINORT ERP',
    description:
      'Shop management software for Cameroon: till, stock, customers, staff and reports for a shop, supermarket, hardware store or wholesaler.',
    h1: 'Shop management software for owners who cannot be everywhere',
    lead: 'One app for the till, the shelves, the staff and the money. Open it on your phone and see how each shop is doing.',
    sections: [
      {
        h: 'What a shop management system should tell you',
        p: ['At any time of day, an owner should be able to answer these five questions:'],
        list: [
          'How much did we sell today, and what margin did we make?',
          'Is the cash in the drawer the cash we should have?',
          'What is about to run out?',
          'Which customers owe us money?',
          'What did we spend, and who approved it?',
        ],
      },
      {
        h: 'Retail software for different kinds of shops',
        table: {
          head: ['Your business', 'What helps most'],
          rows: [
            [
              'Neighbourhood shop, mini-market',
              'A till that works offline, low-stock alerts, customer credit',
            ],
            [
              'Supermarket',
              'Barcodes, several tills, a Z report per cashier, stock counts by category',
            ],
            ['Hardware store', 'Units and decimals (metre, kilogram), credit for builders'],
            ['Clothing and shoes', 'Variants by size and colour, returns'],
            ['Wholesaler', 'Credit limits, payment plans, purchase orders, several shops'],
          ],
        },
      },
      {
        h: 'Supermarket software: many hands, one set of figures',
        p: [
          'A supermarket has many people touching the same stock. A supermarket management system must therefore say who did what. In EINORT ERP each person signs in, sees only what their role needs, and leaves a trace: the activity log keeps the discounts, returns and corrections.',
          'Limits do the rest. A discount or a return above a cashier’s limit needs a manager.',
        ],
      },
      {
        h: 'Store management software for two shops or five',
        p: [
          'With retail management software for several shops, each shop keeps its own stock, tills and sales, and the owner compares them. You no longer have to wait for the evening call to know how the other shop did.',
        ],
      },
      {
        h: 'Wholesale software: sell on credit, buy in volume',
        p: [
          'A wholesaler lives between two debts: what customers owe and what suppliers are owed. EINORT ERP shows both, with their due dates, beside the stock that sits between them.',
        ],
      },
    ],
    faq: [
      {
        q: 'How long does it take to start?',
        a: 'You open an account, enter your products or import them from a CSV file, and sell. The Professional plan includes guided set-up.',
      },
      {
        q: 'Does it suit a restaurant?',
        a: 'It has no table service or kitchen orders, so a restaurant with table service needs another tool. A bakery or a snack counter that sells like a shop can use it.',
      },
      {
        q: 'Is it in French as well?',
        a: 'Yes. Each user picks French or English, and receipts can be bilingual.',
      },
    ],
  },
  webapps: {
    slug: 'web-app-development',
    link: 'Web apps and custom software',
    title: 'Web app and custom software development, Cameroon',
    description:
      'EINORT Solutions is a software development company in Douala, Cameroon. Web app building, custom ERP and business software, on quotation.',
    h1: 'Web app building and custom software in Cameroon',
    lead: 'EINORT Solutions is a software company in Douala. We build web applications and business software around the way your company works.',
    sections: [
      {
        h: 'What we build',
        list: [
          'Web applications used in a browser, on computer and phone.',
          'A custom ERP: your own installation and your own database, for one business.',
          'Tills, stock, purchasing and accounting tools.',
          'Internal tools that replace shared spreadsheets and paper forms.',
          'Changes and additions to an existing EINORT installation.',
        ],
      },
      {
        h: 'Our own software is our reference',
        p: [
          'Many software companies in Cameroon show a list of logos. We prefer to show a product: EINORT ERP, designed and developed by us, is in service as a subscription. It handles offline sales, stock, purchasing and SYSCOHADA accounting, in French and English. You can try it for 7 days before you talk to us about your own project.',
        ],
      },
      {
        h: 'Custom software or a ready-made product?',
        table: {
          head: ['Choose', 'When'],
          rows: [
            ['A ready-made product', 'Your needs are common: sell, stock, invoice, keep accounts'],
            [
              'A custom installation',
              'You want your own database, or rules that a shared product cannot follow',
            ],
            [
              'Custom software development',
              'Your work is unlike others’, and the tool gives you an advantage',
            ],
          ],
        },
        end: ['We will say so if a ready-made product is enough. It costs less and starts sooner.'],
      },
      {
        h: 'How a web app development project runs',
        steps: [
          'We listen: who will use it, for what, and what goes wrong today.',
          'We write down what will be built, and give you a quotation.',
          'We build in stages, and you try each one.',
          'We put it online, and train the people who will use it.',
          'We stay available for corrections and additions.',
        ],
      },
      {
        h: 'Digital transformation, one task at a time',
        p: [
          'Digital transformation sounds large. In practice it begins with one task that wastes time every day: counting stock, chasing payments, copying figures from one file to another. Business automation of that single task pays for the next one. Our digital solutions are planned in that order.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does web application development cost?',
        a: 'It depends on what the application must do, so each project is quoted. Tell us about yours by WhatsApp or email, and we will ask the right questions.',
      },
      {
        q: 'Are you a web development company in Cameroon only?',
        a: 'No. We are based in Douala and do web development in Cameroon, and we can also work at a distance. We work in French and English.',
      },
      {
        q: 'Who keeps the data of a custom installation?',
        a: 'You do. The installation has its own database, and EINORT has no access to it without your permission.',
      },
      {
        q: 'What makes a good software development company in Cameroon?',
        a: 'Ask any of the tech companies in Cameroon three things: to show software that works today, to put the scope in writing, and to say who owns the data and the code. Judge the software company on the answers.',
      },
    ],
  },
  'erp-guide': {
    slug: 'guides/what-is-an-erp',
    link: 'What is an ERP?',
    title: 'What is an ERP? A simple guide for businesses | EINORT',
    description:
      'What is an ERP, what does it do for a small business, and how do you choose the best ERP software? A plain guide with a checklist.',
    h1: 'What is an ERP?',
    lead: 'An ERP is one piece of software that runs the main work of a business: sales, stock, purchasing, customers and accounting. The letters stand for enterprise resource planning.',
    sections: [
      {
        h: 'The idea in one example',
        p: [
          'A shop sells ten bags of rice. Without an ERP, the cashier writes the sale, the storekeeper corrects the stock sheet, and the accountant enters the amount at the end of the month. Three people write the same event three times, and the three versions rarely agree.',
          'With an ERP, the sale is recorded once. The stock goes down, the cash goes up, and the accounting entry is made, from the same record.',
        ],
      },
      {
        h: 'The parts of an ERP',
        table: {
          head: ['Module', 'What it answers'],
          rows: [
            ['Point of sale', 'What did we sell, and how was it paid?'],
            ['Inventory', 'What is left, where, and what is it worth?'],
            ['Purchasing', 'What did we order, receive and owe?'],
            ['Customers and credit', 'Who owes us money, and since when?'],
            ['Accounting', 'Did we make a profit, and what do we own and owe?'],
            ['Reports', 'What should we decide next?'],
          ],
        },
      },
      {
        h: 'Does a small business need one?',
        p: [
          'Not on the first day. The signs come later: stock that never matches, a second shop, staff you do not work beside, credit you can no longer keep in your head, or an accountant who asks for the same papers each month. Two of those signs are enough to start looking.',
        ],
      },
      {
        h: 'How to choose the best ERP software for you',
        p: ['There is no best ERP software for everyone. There is one that fits your work. Check:'],
        list: [
          'Does it keep working when the internet does not?',
          'Does it follow the accounting framework of your country? In Cameroon, that is SYSCOHADA.',
          'Is the whole price clear, in your currency, with users and shops counted?',
          'Can your staff use it in their own language?',
          'Can you take all your data with you if you leave?',
          'Can you try it with your own products before paying?',
          'Does someone answer when you need help?',
        ],
      },
      {
        h: 'Cloud or installed at your place?',
        p: [
          'A cloud ERP runs on the provider’s servers and opens in a browser. You pay a subscription and have nothing to maintain. An installed ERP runs on your own server, with your own database: more control, and more to look after. EINORT offers both.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is an ERP the same as accounting software?',
        a: 'No. Accounting software records the money side. An ERP also runs the work that produces those figures: selling, buying and storing.',
      },
      {
        q: 'How much does an ERP cost?',
        a: 'It ranges widely. EINORT ERP starts at 7,500 FCFA a month for one shop and two users. Accounting and purchasing are included from the Business plan, at 15,000 FCFA a month.',
      },
      {
        q: 'How do I start?',
        a: 'Begin with the till and the stock. Add purchasing and accounting when those are steady.',
      },
    ],
  },
};
