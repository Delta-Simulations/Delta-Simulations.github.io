import { NavLink } from 'react-router-dom'

type NavButtonProps = {
  text: string
  to: string
}

export const NavButton = ({ text, to }: NavButtonProps) => (
  <NavLink to={to} end>{text}</NavLink>
)

export const ExtButton = ({ text, to, newTab }: NavButtonProps & { newTab?: boolean }) => (
  <a href={to} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>
    {text}
  </a>
)
