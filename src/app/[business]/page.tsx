import BusinessPage from "@/components/BusinessPage";

export default function Business({ params }: { params: { business: string } }) {
  return <BusinessPage businessKey={params.business} />;
}
// This page dynamically renders the business page based on the business slug
// It uses the `businessKey` prop to fetch the correct business data from the `businesss` object
// The `BusinessPage` component is responsible for rendering the business details