export const searchByFields = (
  data,
  searchTerm,
  fields
) => {

  if (!searchTerm) return data;

  return data.filter(item =>
    fields.some(field =>
      String(item[field] ?? "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
  );

}