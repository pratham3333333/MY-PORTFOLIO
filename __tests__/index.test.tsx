import { render, screen } from "@testing-library/react"
import Home from "@/app/page"
import "@testing-library/jest-dom"
import jest from "jest" // Import jest to fix the undeclared variable error

// Mock next-themes
jest.mock("next-themes", () => ({
  useTheme: () => ({
    theme: "light",
    setTheme: jest.fn(),
  }),
}))

// Mock intersection observer
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  disconnect: jest.fn(),
}))

describe("Home", () => {
  it("renders the main heading", () => {
    render(<Home />)

    const heading = screen.getByRole("heading", {
      name: /pratham brijendra dubey/i,
    })

    expect(heading).toBeInTheDocument()
  })

  it("renders the technical trainer subtitle", () => {
    render(<Home />)

    const subtitle = screen.getByRole("heading", {
      name: /technical youth trainer/i,
    })

    expect(subtitle).toBeInTheDocument()
  })
})
