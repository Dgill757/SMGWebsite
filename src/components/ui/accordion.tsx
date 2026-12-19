import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

/*
 * A light accordion with the same four exports the pages already use.
 *
 * The Radix one measured every panel on mount (a forced layout each, 22 panels on the home and industry pages),
 * which cost a mid-range phone 130 to 330 ms of main-thread time (measured 2026-12-19). This one never measures:
 * the panel opens by animating grid-template-rows from 0fr to 1fr.
 *
 * Closed answers stay in the page, so search and AI crawlers that render JavaScript can read them.
 * They are inert and visibility:hidden while closed, so keyboard and screen reader users do not land in them.
 */

type RootCtx = { open: string | null; toggle: (value: string) => void; baseId: string }
const AccordionCtx = React.createContext<RootCtx | null>(null)
const ItemCtx = React.createContext<string>("")

function useAccordion(): RootCtx {
  const ctx = React.useContext(AccordionCtx)
  if (!ctx) throw new Error("Accordion parts must be used inside <Accordion>")
  return ctx
}

type AccordionProps = Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> & {
  /** Kept for compatibility. Only one panel is open at a time. */
  type?: "single"
  /** Lets the open panel be closed again. */
  collapsible?: boolean
  defaultValue?: string
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ type: _type, collapsible = false, defaultValue, children, ...props }, ref) => {
    const [open, setOpen] = React.useState<string | null>(defaultValue ?? null)
    const baseId = React.useId()
    const toggle = React.useCallback(
      (value: string) => setOpen((cur) => (cur === value ? (collapsible ? null : cur) : value)),
      [collapsible]
    )
    const ctx = React.useMemo(() => ({ open, toggle, baseId }), [open, toggle, baseId])
    return (
      <AccordionCtx.Provider value={ctx}>
        <div ref={ref} data-orientation="vertical" {...props}>
          {children}
        </div>
      </AccordionCtx.Provider>
    )
  }
)
Accordion.displayName = "Accordion"

const AccordionItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { value: string }>(
  ({ className, value, children, ...props }, ref) => {
    const { open } = useAccordion()
    return (
      <ItemCtx.Provider value={value}>
        <div ref={ref} data-state={open === value ? "open" : "closed"} className={cn("border-b", className)} {...props}>
          {children}
        </div>
      </ItemCtx.Provider>
    )
  }
)
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, children, ...props }, ref) => {
    const { open, toggle, baseId } = useAccordion()
    const value = React.useContext(ItemCtx)
    const isOpen = open === value
    return (
      <h3 className="flex">
        <button
          ref={ref}
          type="button"
          id={`${baseId}-t-${value}`}
          aria-expanded={isOpen}
          aria-controls={`${baseId}-c-${value}`}
          data-state={isOpen ? "open" : "closed"}
          onClick={() => toggle(value)}
          className={cn(
            "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
            className
          )}
          {...props}
        >
          {children}
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
        </button>
      </h3>
    )
  }
)
AccordionTrigger.displayName = "AccordionTrigger"

const AccordionContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    const { open, baseId } = useAccordion()
    const value = React.useContext(ItemCtx)
    const isOpen = open === value
    return (
      <div
        ref={ref}
        id={`${baseId}-c-${value}`}
        role="region"
        aria-labelledby={`${baseId}-t-${value}`}
        data-state={isOpen ? "open" : "closed"}
        inert={!isOpen}
        className="accordion-panel text-sm"
        {...props}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={cn("pb-4 pt-0", className)}>{children}</div>
        </div>
      </div>
    )
  }
)
AccordionContent.displayName = "AccordionContent"

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
