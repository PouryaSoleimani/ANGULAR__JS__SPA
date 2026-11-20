// TODOS SERVICE
app.factory('TodosService', function () {
  return {
    getAllUsers: async function () {
      var result = await supabase
        .from('users')
        .select('*')
        .order("created_at", { ascending: false });
      console.log('users result  => ', result)
    },


  }
})