export const address = ({
  address: a,
}: {
  address: { city: string; street: string; building: string; details?: string }
}) => [a.city, a.street, a.building, a.details].filter(Boolean).join(', ')
