import os
import sys

def read_pdf(path):
    print(f"--- Reading PDF: {path} ---")
    try:
        import fitz
        doc = fitz.open(path)
        for page in doc:
            print(page.get_text())
    except Exception as e:
        print(f"Error reading {path}: {e}")

def read_docx(path):
    print(f"--- Reading DOCX: {path} ---")
    try:
        from docx import Document
        doc = Document(path)
        for para in doc.paragraphs:
            print(para.text)
    except Exception as e:
        print(f"Error reading {path}: {e}")

def read_pptx(path):
    print(f"--- Reading PPTX: {path} ---")
    try:
        from pptx import Presentation
        prs = Presentation(path)
        for slide in prs.slides:
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    print(shape.text)
    except Exception as e:
        print(f"Error reading {path}: {e}")

def main():
    data_dir = r"E:\Milladhya\data"
    files = os.listdir(data_dir)
    for f in files:
        path = os.path.join(data_dir, f)
        if f.endswith(".pdf"):
            read_pdf(path)
        elif f.endswith(".docx"):
            read_docx(path)
        elif f.endswith(".pptx"):
            read_pptx(path)

if __name__ == "__main__":
    main()
