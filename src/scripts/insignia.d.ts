declare module 'insignia' {
   interface InsigniaOptions {
      delimiter?: string
      deletion?: boolean
      validate?: (value: string, index: number) => boolean
   }

   interface InsigniaInstance {
      tags(): string[]
      add(value: string): void
      remove(value: string): void
      destroy(): void
   }

   function insignia(input: HTMLInputElement, options?: InsigniaOptions): InsigniaInstance

   export default insignia
}
