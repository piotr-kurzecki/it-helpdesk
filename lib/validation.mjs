export const priorities = ['Niski','Średni','Wysoki'];
export const statuses = ['Otwarte','W trakcie','Zamknięte'];
export function validate(data) {
  const errors = {};
  for (const [key,label,max] of [['title','Tytuł',120],['description','Opis',2000],['reporter','Zgłaszający',100]]) {
    if (typeof data?.[key] !== 'string' || !data[key].trim() || data[key].trim().length > max) errors[key] = `${label}: wymagane od 1 do ${max} znaków.`;
  }
  if (!priorities.includes(data?.priority)) errors.priority = 'Wybierz priorytet.';
  if (!statuses.includes(data?.status)) errors.status = 'Wybierz status.';
  return errors;
}
