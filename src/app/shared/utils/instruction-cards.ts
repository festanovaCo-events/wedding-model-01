import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { FEATURE_FLAGS } from '../constants/flags/feature-flags.constant';

export function visibleInstructionCards() {
  return MODEL_01_INFO.instructions.cards.filter((card) =>
    card.id === 'music' ? FEATURE_FLAGS.MUSIC_CARD : true,
  );
}

export type InstructionCard = ReturnType<typeof visibleInstructionCards>[number];
