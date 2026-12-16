export function FieldMessage({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p role="alert" id={id} className="mt-1 text-sm text-red-700">
      {message}
    </p>
  ) : null
}
