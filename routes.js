const express = require('express')
const router = express.Router()

router.get('/address/list', (req,res) => {
    res.send('List Location')
})

router.get('/address/:address_id', (req, res) => {
    const address_id = req.params.address_id
    res.send(`Detail of location ${address_id}`)
})

router.post('/address', (req, res) => {
    res.send('Create new address')
})

router.patch('/address/:address_id', (req, res) => {
    const address_id = req.params.address_id
    res.send(`Update location ${address_id}`)
})

router.delete('/address/:address_id', (req,res) => {
    const address_id = req.params.address_id
    res.send(`Delete location ${address_id}`)
})

module.exports = router;


