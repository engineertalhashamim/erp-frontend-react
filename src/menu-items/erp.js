// icons
import {
  IconUsers,
  IconPlus,
  IconAddressBook,
  IconReceipt,
  IconFileText,
  IconTarget,
  IconBriefcase,
  IconShare3,
  IconSettings
} from '@tabler/icons-react';

const icons = {
  IconUsers,
  IconPlus,
  IconAddressBook,
  IconReceipt,
  IconFileText,
  IconBriefcase,
  IconTarget,
  IconShare3,
  IconSettings
};

// ==============================|| CRM MENU ITEMS ||============================== //
const erp = {
  id: 'erp',
  title: 'ERP',
  type: 'group',
  children: [
    {
      id: 'erp-users',
      title: 'Users',
      type: 'item',
      url: '/erp/users/list',
      icon: icons.IconUsers,
      breadcrumbs: false
    },
    {
      id: 'erp-stt-module',
      title: 'Module',
      type: 'item',
      url: '/erp/stt_module/list',
      icon: icons.IconSettings,
      breadcrumbs: false
    },
    {
      id: 'erp-sub-module',
      title: 'Sub Module',
      type: 'item',
      url: '/erp/sub_module/list',
      icon: icons.IconFileText,
      breadcrumbs: false
    }
  ]
};

export default erp;
