// 変種（Rounded）、別名のパスからのimport、パッケージに無い名前
import MenuIcon from '@mui/icons-material/Menu';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import GhostIcon from '@mui/icons-material/NotARealIcon';
import { SyncDotIcon } from '@/icons/TaskBadgeIcon';

export const AppHeader = () => (
  <header>
    <MenuIcon />
    <SettingsRoundedIcon />
    <GhostIcon />
    <SyncDotIcon />
  </header>
);
