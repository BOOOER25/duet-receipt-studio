// Remember the notice, not model availability: browser caches can be cleared
// independently, so later progress must still describe resource loading.
export function createCutoutNotice(getStorage,key) {
  let shown=false;
  return ()=>{
    if(shown)return false;
    shown=true;
    try{
      const storage=getStorage();
      if(storage.getItem(key)==='1')return false;
      storage.setItem(key,'1');
    }catch{
      // Restricted storage still permits one notice per page session.
    }
    return true;
  };
}
