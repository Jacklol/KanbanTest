import { Banner, Header, LoaderComponent } from '@/components';

const HeaderArea = ({
  isLoading,
  menuToggleOpen,
  showFilter,
  setShowFilter,
  showSearch,
  setShowSearch,
  toggleLockClass,
  showAdd,
  setShowAdd,
  profile,
}) => {
  return (
    <>
      {isLoading && <LoaderComponent />}
      {!menuToggleOpen && !isLoading && <Banner style={{ maxWidth: 768 }} />}
      {!isLoading && (
        <Header
          menuToggleOpen={menuToggleOpen}
          setMenuToggleOpen={() => {}}
          showFilter={showFilter}
          setShowFilter={setShowFilter}
          showSearch={showSearch}
          setShowSearch={setShowSearch}
          toggleLockClass={toggleLockClass}
          showAdd={showAdd}
          setShowAdd={setShowAdd}
          profile={profile}
        />
      )}
    </>
  );
};

export default HeaderArea;
