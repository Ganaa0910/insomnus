export class InsufficientGoldException extends Error {
  public currentGold: number
  public upgradeCost: number
  public progress: string

  constructor(currentGold: number, upgradeCost: number, progress: string) {
    super('Insufficient gold')
    this.name = 'InsufficientGold'
    this.currentGold = currentGold
    this.upgradeCost = upgradeCost
    this.progress = progress
  }
}
