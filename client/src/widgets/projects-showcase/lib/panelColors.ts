// Cycled by project index for the crossfading panel backgrounds.
// Swap these for real project screenshots later without touching layout code.
export const panelBackgrounds = [
  'radial-gradient(circle at 30% 20%, #2a1a4d 0%, #08070d 60%)',
  'radial-gradient(circle at 70% 30%, #0f3a42 0%, #08070d 60%)',
  'radial-gradient(circle at 40% 70%, #4a1a3a 0%, #08070d 60%)',
  'radial-gradient(circle at 60% 60%, #1a3a2a 0%, #08070d 60%)',
]

export function getPanelBackground(index: number): string {
  return panelBackgrounds[index % panelBackgrounds.length]
}
