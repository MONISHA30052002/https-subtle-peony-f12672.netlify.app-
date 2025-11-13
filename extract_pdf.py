import PyPDF2
import json

pdf_path = '/vercel/sandbox/uploads/V-Monisha13NOVEMBER (1).pdf'

with open(pdf_path, 'rb') as file:
    pdf_reader = PyPDF2.PdfReader(file)
    
    content = {
        'num_pages': len(pdf_reader.pages),
        'pages': []
    }
    
    for page_num in range(len(pdf_reader.pages)):
        page = pdf_reader.pages[page_num]
        text = page.extract_text()
        content['pages'].append({
            'page_number': page_num + 1,
            'text': text
        })
    
    print(json.dumps(content, indent=2))
