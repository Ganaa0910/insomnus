import { BaseCommand } from '@adonisjs/core/ace'
import type { CommandOptions } from '@adonisjs/core/types/ace'

export default class Seed extends BaseCommand {
  static commandName = 'seed'
  static description = ''

  static options: CommandOptions = {}

  async run() {
    this.logger.info('Hello world from "Seed"')
  }
}