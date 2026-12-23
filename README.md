# lavaca-web-Sanchez-Ramirez

Frontend de **LaVaca** desarrollado con **React + TypeScript + Vite + Sass**, siguiendo **Atomic Design** y **Screaming Architecture**.

## Reparto del trabajo
- **Madeline (`feature/auth-perfil-madeline`):**
  - `src/styles/` (`tokens.scss`, `reset.scss`, `utilities.scss`)
  - `src/design-system/atoms/` (`Button`, `Input`, `Label`, `Chip`, `ProgressBar`)
  - `src/design-system/templates/` (`AuthLayout`, `DashboardLayout`)
  - Módulos `auth/` y `perfil/`
- **Sylvia (`feature/vacas-aportes-sylvia`):**
  - `src/design-system/molecules/` (`VacaProgress`, `FormField`, `MemberChip`)
  - `src/design-system/organisms/` (`VacaCard`, `VacaList`, `Navbar`)
  - Módulos `vacas/` y `aportes/`

## Cómo ejecutar el proyecto
```bash
npm install
npm run dev
