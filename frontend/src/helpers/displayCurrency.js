const displayNPRCurrency = (num) => {
    const formatter = new Intl.NumberFormat('en-IN',{
        // style : "currency",
        // currency : 'NPR',
        minimumFractionDigits : 2
    })

    return `Rs. ${formatter.format(num)}`

}

export default displayNPRCurrency