import { ChartNoAxesCombined, Compass, Network } from "lucide-react";

export const advisory = [
  {
    Icon: Compass,
    title: "Market entry",
    description: "For technology brands entering Pakistan, I can help identify the first customer segments to target, evaluate distributors and plan a launch.",
    link: "Market entry checklist",
    slug: "market-entry",
    headline: "Before your first shipment to Pakistan",
    introduction: "A distributor is ready to place an order. Before agreeing on a shipment, trace one product from the warehouse to the customer who will use it.",
    sections: [
      {
        title: "Who will buy the first units?",
        text: "Choose a product, a customer group and a city. Ask prospective partners to describe the last comparable sale they made. Who chose the product? Who approved the purchase? What made the buyer choose that supplier?",
      },
      {
        title: "Who will support the customer?",
        text: "Walk through a warranty claim before launch. If a laptop fails in Faisalabad but the stock is in Lahore, who collects it, authorizes a replacement and updates the buyer? Agree on those responsibilities in writing.",
      },
      {
        title: "What will justify a second shipment?",
        text: "Agree on a review date and the evidence you’ll need. Look at units sold to end customers, stock remaining with dealers and repeat orders. A full distributor warehouse tells you little about customer demand.",
      },
    ],
  },
  {
    Icon: Network,
    title: "Channel development",
    description: "For distributors looking to expand, I can review regional coverage, identify gaps in the reseller network and design a partner recruitment plan.",
    link: "Partner selection guide",
    slug: "partner-selection",
    headline: "What will the next reseller add?",
    introduction: "A city can have dozens of registered dealers and still lack a partner who can install and support an enterprise network. Start the search with the work that needs doing.",
    sections: [
      {
        title: "Map recent orders",
        text: "Group orders by city, customer type and product. Mark which dealers have placed repeat orders and which have gone quiet. Compare that picture with recent inquiries that did not turn into sales.",
      },
      {
        title: "Define the missing capability",
        text: "A buyer may need installation, a local demonstration or an urgent replacement. If an existing partner can meet that need with training or access to demo equipment, try that before recruiting another dealer in the same area.",
      },
      {
        title: "Agree on a first opportunity",
        text: "Ask a prospective partner to bring one suitable customer opportunity to the table. Name the people who will prepare the quote, demonstrate the product and follow up. Set a date to review the customer’s response together.",
      },
    ],
  },
  {
    Icon: ChartNoAxesCombined,
    title: "Sales performance",
    description: "For commercial leaders, I can assess pricing, credit terms and sales forecasts, then help set targets that account for both revenue and margin.",
    link: "Forecast review guide",
    slug: "forecast-review",
    headline: "Three questions for a sales forecast review",
    introduction: "Take one large order from the quarter’s forecast. Ask the salesperson and the channel partner to walk through the same deal. Where their answers differ, there’s a decision to make.",
    sections: [
      {
        title: "What changed since the last review?",
        text: "Ask for a specific step the customer has taken, such as approving a specification or confirming a budget. If the only change is a later closing date, find out whose approval is still missing.",
      },
      {
        title: "Can the order ship on time?",
        text: "Compare the promised delivery date with available stock, allocation and the reseller’s credit position. Check whether two partners have quoted the same end customer so the team counts the opportunity only once.",
      },
      {
        title: "What margin will remain?",
        text: "Review the latest quote alongside any discounts, delivery commitments and support costs. Record who can approve a change in terms. End the review with a named owner and a date for the next customer conversation.",
      },
    ],
  },
];
