# GlassButton frosted section extraction - TODO

- [ ] Add `.glass-section-bg` CSS class to:
  - [ ] src/customer_app/index.css
  - [ ] src/employee_app/index.css
  - [ ] src/admin_app/index.css
  - [ ] src/super_admin_app/index.css
- [ ] Apply `className="glass-section-bg"` to wrapper/popup panel containers ONLY in:
  - [ ] src/employee_app/App.tsx (sidebar, header, main glass viewport, premium popup panels)
  - [ ] src/customer_app/App.tsx (main panels + modal/popup wrapper panels)
  - [ ] src/admin_app/App.tsx (header + main panel wrappers + popup panels)
  - [ ] src/super_admin_app/App.tsx (main view screen wrapper + modal/popup panel wrappers)
- [ ] Run `npm run dev` and ensure 0 errors.
- [ ] Sanity check constraint: no text/buttons/inputs/icons get glass-section-bg.

