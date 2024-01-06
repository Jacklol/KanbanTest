import React, { useContext, useState } from 'react';

import { SearchMenuFilterBlock } from './search-menu-filter-block';
import { StateContext } from './state-provider';
import { px } from '../constants/Px';
import { Icon } from './Icon';

export const FiltersFilter = ({item,arr,filterTotalOptions,setFilterTotalOptions}) => {

  const { setSelectedOptionsObjectFilters, selectedOptionsObjectFilters } = useContext(StateContext);

  const [isShowFilters,setIsShowFilters] = useState(false)

 console.log(selectedOptionsObjectFilters);
  const { setSelectedOptionsTitle, selectedOptionsTitle } = useContext(StateContext);
  return (
    <div>
      <div
        className="flex flex-column   border-b-[1px] border-solid border-[rgb(0,0,0,0.3)]"
        style={{
          paddingTop: item.id === 1 ? px(0) : item.id === 2 ? px(18) : px(20),
        }}
      >
        <div className='flex flex-row justify-between' style={{paddingBottom: item.id === 1 ? px(24.47) : item.id === 2 ? px(22.11) : px(25.37),}}>
          <div className='flex flex-row'>
            <div style={{ width: px(42.67), marginRight: px(7.33) }}>
              <Icon
                type={item.iconType}
                width={item.iconWidth}
                height={item.iconHeight}
                viewBox={item.viewBox}
              />
            </div>
            <p className="font-normal " style={{ fontSize: px(20), lineHeight: px(26) }}>
              {item.title}
            </p>
          </div>
          <p
            className="font-normal text-[#0A84FE] "
            style={{ fontSize: px(15), lineHeight: px(20) }}
            onClick={()=>setIsShowFilters(!isShowFilters)}
          >
            {isShowFilters?'скрыть':'показать'}
          </p>
        </div>
     {isShowFilters &&
      <div className="search-menu-item-filter-items" style={{
        paddingTop:px(20),
        paddingBottom:px(20)
      }}>{arr.map((item)=>(<SearchMenuFilterBlock
            selectedOptionsTitle={selectedOptionsTitle}
            setSelectedOptionsTitle={setSelectedOptionsTitle}
            key={item?.value}
            filter={item}
            // onChange={selected => {
            //   // console.log(selected)
            // }}
            filtersObject
          />))}</div>
     }
        {
          isShowFilters && item.id===2?<p></p>:''
        }
      </div>
    </div>
  );
};

export default FiltersFilter;
