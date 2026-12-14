/**
 * Liefert strukturierte i18n-Nachrichten (Listen, Objekte) als einfache Strings.
 * `tm` gibt je nach Build kompilierte Nachrichten oder AST-Knoten zurück; die Blätter
 * werden deshalb über ihren Pfad mit `t` aufgelöst.
 */
function isMessageNode(value: object): boolean {
  return typeof (value as { type?: unknown }).type === 'number';
}

export function useMessages() {
  const { tm, t } = useI18n();

  function resolve(value: unknown, path: string): unknown {
    if (Array.isArray(value)) return value.map((entry, index) => resolve(entry, `${path}.${index}`));
    if (value && typeof value === 'object' && !isMessageNode(value)) {
      return Object.fromEntries(
        Object.keys(value).map((key) => [key, resolve((value as never)[key], `${path}.${key}`)]),
      );
    }
    return t(path);
  }

  return function messages<T>(key: string): T {
    return resolve(tm(key), key) as T;
  };
}
