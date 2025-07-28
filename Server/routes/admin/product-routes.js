const express = require('express')
const router = express.Router()
const {upload}  = require('../../helpers/cloudinary') 
const {
    handleImageUploading,
    editTheProduct,
    addProduct,
    deleteTheProduct,
    fetchTheProduct

} = require('../../Controllers/admin/Products-controller')

router.post('/upload-image', upload.single('my_file'),handleImageUploading)
router.post('/add',addProduct)
router.put('/edit/:id',editTheProduct)
router.delete('/delete/:id',deleteTheProduct)
router.get('/get',fetchTheProduct)

module.exports = router;