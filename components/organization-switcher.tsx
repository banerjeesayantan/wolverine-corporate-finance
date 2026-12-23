"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Building2 } from "lucide-react";

export type OrganizationOption = {
  id: string;
  name: string;
  description: string;
  initials: string;
};

type OrganizationSwitcherProps = {
  organizations: OrganizationOption[];
  activeOrganizationId: string;
  onOrganizationChange: (organizationId: string) => void;
};

export function OrganizationSwitcher({
  organizations,
  activeOrganizationId,
  onOrganizationChange,
}: OrganizationSwitcherProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!switcherRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);
  const activeOrganization =
    organizations.find((organization) => organization.id === activeOrganizationId) ??
    organizations[0];

  if (!activeOrganization) return null;

  return (
    <div className="organization-switcher" ref={switcherRef}>
      <button
        ref={triggerRef}
        type="button"
        className="top-org-switch"
        aria-label={`Switch organization. Current organization: ${activeOrganization.name}`}
        aria-expanded={open}
        aria-controls={open ? "organization-switcher-options" : undefined}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="org-avatar">{activeOrganization.initials}</span>
        <span className="top-org-copy">
          <strong>{activeOrganization.name}</strong>
          <small>{activeOrganization.description}</small>
        </span>
        <ChevronDown className={open ? "org-chevron org-chevron-open" : "org-chevron"} size={15} />
      </button>

      {open && (
        <>
          <div id="organization-switcher-options" className="org-switcher-menu" role="group" aria-label="Organizations">
            <p className="org-menu-heading">SWITCH ORGANIZATION</p>
            {organizations.map((organization) => {
              const selected = organization.id === activeOrganization.id;
              return (
                <button
                  type="button"
                  aria-pressed={selected}
                  className={selected ? "org-option org-option-active" : "org-option"}
                  key={organization.id}
                  onClick={() => {
                    if (organization.id !== activeOrganization.id) {
                      onOrganizationChange(organization.id);
                    }
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  <span className="org-option-avatar">{organization.initials}</span>
                  <span className="org-option-copy">
                    <strong>{organization.name}</strong>
                    <small>{organization.description}</small>
                  </span>
                  {selected ? <Check size={16} className="org-option-check" /> : null}
                </button>
              );
            })}
            <div className="org-menu-footnote">
              <Building2 size={13} />
              <span>Demo organizations · Preview only</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
