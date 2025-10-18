import { ChevronDown } from '@/components/icons';
import { cn } from '@/shared/lib/utils';
import { CollapsibleItem } from '@/types/collapse-list';
import { Badge } from '../../badge';
export const CollapsibleListItem = ({
  item,
  handleItemClick,
  hasChildren,
  isExpanded,
}: {
  item: CollapsibleItem;
  handleItemClick: () => void;
  hasChildren: boolean;
  isExpanded: boolean;
}) => {
  return (
    <div key={item.id} className='mb-1'>
      <div
        className={cn(
          'rounded-lg  transition-all duration-200',
          isExpanded ? 'bg-secondary' : 'bg-anti-flash'
        )}
      >
        <div
          className='flex items-center justify-between p-3 cursor-pointer'
          onClick={handleItemClick}
        >
          <div className='flex items-center space-x-3'>
            <span className={cn(
              'font-medium',
              isExpanded ? 'text-white' : 'text-primary'
            )}>
              {item.title}
            </span>
            {item.badge && <Badge>{item.badge}</Badge>}
          </div>

          {hasChildren && (
            <div className='flex-shrink-0'>
              {isExpanded ? (
                <ChevronDown className='w-4 h-4 rotate-180 [&>path]:stroke-white' />
              ) : (
                <ChevronDown className='w-4 h-4' />
              )}
            </div>
          )}
        </div>
        {isExpanded && hasChildren && (
          <div className='space-y-1 p-4'>
            {item.children?.map((child) => (
              <div key={child.id} className='flex items-center gap-2 transition-all duration-300 cursor-pointer group'>
                <div className='w-2 h-2 bg-anti-flash rounded-full group-hover:ml-2 transition-all duration-300' />
                <span className={cn(
                  'font-medium text-sm transition-all duration-300',
                  'text-white/70 group-hover:text-white group-hover:text-[15px]'
                )}>
                  {child.title}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
