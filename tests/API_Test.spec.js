const {test, expect} = require('@playwright/test');

test('API GET', async({request})=>{
    const response=await request.get('https://reqres.in/api/users?page=2')
    expect(response.status()).toBe(200)
    const body=await response.json()
    console.log(body)
    expect(body.page).toBe(2)
    expect(body.data[0].first_name).toBe('Michael')
});

test('API POST',async({request})=>{
    const response=await request.post('https://reqres.in/api/users',{
        data:{
            name:'morpheus',
            job:'leader'
        }
        })
        expect(response.status()).toBe(201)
        const body=await response.json()
        console.log(body)
        expect(body.name).toBe('morpheus')
        expect(body.job).toBe('leader')
    })

test('API PUT',async({request})=>{
        const response=await request.put('https://reqres.in/api/users/2',{
           data:{
            name:'morpheus',
            job:'leader'
        }
    })
    expect(response.status()).toBe(200)
    const body=await response.json()
    console.log(body)
    expect(body.name).toBe('morpheus')
    expect(body.job).toBe('leader')
})     

test('API DELETE',async({request})=>{
    const response=await request.delete('https://reqres.in/api/users/2')
    expect(response.status()).toBe(204)
})
