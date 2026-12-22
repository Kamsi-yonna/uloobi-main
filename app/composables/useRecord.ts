type RecordFunction = (...args: any[]) => any

export const useRecord = <T>(obj: T) => {
  const get = <V = any>(path: string, functions: (RecordFunction | [RecordFunction, ...any[]])[] | null = null): V => {
    let pathResult = lodashGet(obj, path)

    if (functions) {
      for (const func of functions) {
        if (typeof func === 'function') {
          pathResult = func(pathResult)
        }
        else if (Array.isArray(func)) {
          const [funcRef, ...params] = func
          pathResult = funcRef(pathResult, ...params)
        }
      }
    }

    return pathResult
  }

  return reactive({
    obj,
    get
  })
}

export const useRecords = <T>(arr: T[]) => arr.map(obj => useRecord(obj))

// Still in beta but works
