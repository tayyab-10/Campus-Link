import React from "react";
import SimplePage from "./SimplePage";

const Terms = () => (
  <SimplePage
    title="Terms of Service"
    description={
      `By using Campus Link, you agree to our terms and conditions. You can cancel your subscription at any time:

• For monthly plans: If you cancel, you will be refunded the amount for the month in which you cancel.
• For yearly plans: If you cancel, you will be refunded the amount for the remaining months, starting from the month of cancellation and including all subsequent months.

All refunds are processed promptly. For more details, please contact our support team. Use of Campus Link is subject to our privacy policy and community guidelines.`
    }
  />
);

export default Terms;
