from django.shortcuts import render, redirect
from django.views.decorators.csrf import csrf_exempt
from django.db import connection

# Show all colleges with ordering by status
def show_data(request):
    query = """
        SELECT id, clg_name, clg_addres, clg_district, status
        FROM colleges_list
        ORDER BY 
            CASE 
                WHEN status = 'super' THEN 1
                WHEN status = 'good' THEN 2
                WHEN status = 'bad' THEN 3
                ELSE 4
            END, clg_name
    """
    with connection.cursor() as cursor:
        cursor.execute(query)
        data = cursor.fetchall()

    return render(request, 'college_list.html', {'std': data})


# Update status for selected college IDs
@csrf_exempt
def update_status(request):
    if request.method == "POST":
        selected_ids = request.POST.getlist('selected_ids')
        status = request.POST.get('status')

        if selected_ids and status:
            placeholders = ','.join(['%s'] * len(selected_ids))
            query = f"""
                UPDATE colleges_list
                SET status = %s
                WHERE id IN ({placeholders})
            """
            params = [status] + selected_ids
            with connection.cursor() as cursor:
                cursor.execute(query, params)

    return redirect('college_list')
